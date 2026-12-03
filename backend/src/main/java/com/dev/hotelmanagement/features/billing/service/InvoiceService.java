package com.dev.hotelmanagement.features.billing.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.billing.dto.request.PayInvoiceRequest;
import com.dev.hotelmanagement.features.billing.dto.response.InvoiceResponse;
import com.dev.hotelmanagement.features.billing.enums.InvoiceStatus;
import com.dev.hotelmanagement.features.billing.enums.PaymentMethod;
import com.dev.hotelmanagement.features.billing.filters.InvoiceFilter;
import com.dev.hotelmanagement.features.billing.mapper.InvoiceMapper;
import com.dev.hotelmanagement.features.billing.model.Invoice;
import com.dev.hotelmanagement.features.billing.repo.InvoiceRepo;
import com.dev.hotelmanagement.features.payment.enums.PaymentStatus;
import com.dev.hotelmanagement.features.payment.repo.PaymentRepo;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.exceptions.custom.AlreadyExistException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.NotFoundException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import com.dev.hotelmanagement.features.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.time.format.DateTimeFormatter;
import java.time.temporal.ChronoUnit;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;
import static com.dev.hotelmanagement.features.billing.specification.InvoiceSpecification.withFilter;

@Service
@Transactional
@RequiredArgsConstructor
public class InvoiceService {

    private final InvoiceRepo invoiceRepo;
    private final InvoiceMapper invoiceMapper;
    private final PaymentRepo paymentRepo;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    // Called by ReservationService.checkOut, inside the check-out transaction
    public void createInvoice(User actor, Reservation reservation) {
        if (invoiceRepo.existsByReservationId(reservation.getId())) {
            throw new AlreadyExistException("An invoice already exists for this reservation");
        }

        // Billed on the booked nights, at the rate snapshot on the reservation
        int nights = (int) ChronoUnit.DAYS.between(reservation.getCheckInDate(), reservation.getCheckOutDate());

        Invoice invoice = new Invoice();
        invoice.setInvoiceNumber(generateInvoiceNumber());
        invoice.setReservation(reservation);
        invoice.setGuestName(reservation.getGuest().getFirstName() + " " + reservation.getGuest().getLastName());
        invoice.setRoomNumber(reservation.getRoom().getRoomNumber());
        invoice.setCheckInDate(reservation.getCheckInDate());
        invoice.setCheckOutDate(reservation.getCheckOutDate());
        invoice.setNights(nights);
        invoice.setPricePerNight(reservation.getPricePerNight());
        invoice.setTotalAmount(reservation.getPricePerNight().multiply(BigDecimal.valueOf(nights)));
        // A confirmed MoMo deposit comes off the bill; a stay it fully covers is settled right away
        BigDecimal deposit = paymentRepo.sumAmount(reservation.getId(), PaymentStatus.CONFIRMED);
        if (deposit != null) {
            invoice.setDepositPaid(deposit);

            if (deposit.compareTo(invoice.getTotalAmount()) >= 0) {
                invoice.setStatus(InvoiceStatus.PAID);
                invoice.setPaymentMethod(PaymentMethod.MOBILE_MONEY);
                invoice.setPaidAt(Instant.now());
            }
        }

        Invoice saved = invoiceRepo.save(invoice);

        eventPublisher.publishEvent(AuditRequest.log(actor, INVOICE_CREATED,
                "Invoice created at check-out",
                Map.of("invoice number", saved.getInvoiceNumber(),
                        "guest", saved.getGuestName(),
                        "total", saved.getTotalAmount().toPlainString())));
    }

    @Transactional(readOnly = true)
    public PageResponse<InvoiceResponse> getAllInvoices(InvoiceFilter filter, Pageable pageable) {
        Page<InvoiceResponse> invoices = invoiceRepo.findAll(withFilter(filter), pageable)
                .map(invoiceMapper::toDto);
        return PageResponse.from(invoices);
    }

    @Transactional(readOnly = true)
    public InvoiceResponse getInvoice(UUID invoiceId) {
        Invoice invoice = invoiceRepo.findById(invoiceId)
                .orElseThrow(() -> new NotFoundException("Invoice not found"));
        return invoiceMapper.toDto(invoice);
    }

    public InvoiceResponse payInvoice(UUID staffId, UUID invoiceId, PayInvoiceRequest request) {
        User actor = authHelper.getUser(staffId);
        Invoice invoice = invoiceRepo.findByIdForUpdate(invoiceId)
                .orElseThrow(() -> new NotFoundException("Invoice not found"));

        if (invoice.getStatus() != InvoiceStatus.UNPAID) {
            throw new ValidationException("This invoice has already been paid");
        }

        invoice.setStatus(InvoiceStatus.PAID);
        invoice.setPaymentMethod(request.paymentMethod());
        invoice.setPaidAt(Instant.now());

        eventPublisher.publishEvent(AuditRequest.log(actor, INVOICE_PAID,
                "Staff marked an invoice as paid",
                Map.of("invoice number", invoice.getInvoiceNumber(),
                        "total", invoice.getTotalAmount().toPlainString(),
                        "payment method", request.paymentMethod().name())));

        return invoiceMapper.toDto(invoice);
    }

    // Helpers...

    // INV-20261202-A1B2C3: the date plus a random suffix, so there is no counter to race on
    private String generateInvoiceNumber() {
        String date = LocalDate.now().format(DateTimeFormatter.BASIC_ISO_DATE);
        String number;
        do {
            String suffix = UUID.randomUUID().toString().replace("-", "")
                    .substring(0, 6).toUpperCase(Locale.ROOT);
            number = "INV-" + date + "-" + suffix;
        } while (invoiceRepo.existsByInvoiceNumber(number));
        return number;
    }
}
