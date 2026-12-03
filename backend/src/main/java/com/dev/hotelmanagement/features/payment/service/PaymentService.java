package com.dev.hotelmanagement.features.payment.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.payment.dto.request.RefundPaymentRequest;
import com.dev.hotelmanagement.features.payment.dto.request.RejectPaymentRequest;
import com.dev.hotelmanagement.features.payment.dto.request.SubmitPaymentRequest;
import com.dev.hotelmanagement.features.payment.dto.response.PaymentResponse;
import com.dev.hotelmanagement.features.payment.enums.PaymentStatus;
import com.dev.hotelmanagement.features.payment.filters.PaymentFilter;
import com.dev.hotelmanagement.features.payment.mapper.PaymentMapper;
import com.dev.hotelmanagement.features.payment.model.Payment;
import com.dev.hotelmanagement.features.payment.repo.PaymentRepo;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.reservation.repo.ReservationRepo;
import com.dev.hotelmanagement.features.settings.service.SettingsService;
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
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;
import static com.dev.hotelmanagement.features.payment.constants.PaymentConstants.MAX_REJECTED_PAYMENTS;
import static com.dev.hotelmanagement.features.payment.specification.PaymentSpecification.withFilter;

// Lock order everywhere is reservation, then payment, so confirming and cancelling can never deadlock
@Service
@Transactional
@RequiredArgsConstructor
public class PaymentService {

    private final PaymentRepo paymentRepo;
    private final PaymentMapper paymentMapper;
    private final ReservationRepo reservationRepo;
    private final SettingsService settingsService;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    // ---- Guest side

    public PaymentResponse submitPayment(UUID userId, UUID reservationId, SubmitPaymentRequest request) {
        User user = authHelper.getUser(userId);
        Reservation reservation = reservationRepo.findByIdForUpdate(reservationId)
                .filter(found -> userId.equals(found.getGuest().getUserId()))
                .orElseThrow(() -> new NotFoundException("Reservation not found"));

        if (reservation.getStatus() != ReservationStatus.PENDING_PAYMENT) {
            throw new ValidationException("This reservation is not waiting for a payment");
        }
        if (reservation.getHoldExpiresAt() != null && reservation.getHoldExpiresAt().isBefore(Instant.now())) {
            throw new ValidationException("The hold on this booking has expired, please book again");
        }
        if (paymentRepo.existsByReservationIdAndStatus(reservationId, PaymentStatus.SUBMITTED)) {
            throw new ValidationException("A payment for this booking is already waiting to be checked");
        }
        if (paymentRepo.countByReservationIdAndStatus(reservationId, PaymentStatus.REJECTED) >= MAX_REJECTED_PAYMENTS) {
            throw new ValidationException("Too many rejected payments, please contact the hotel");
        }

        String transactionId = request.transactionId().trim().toUpperCase(Locale.ROOT);
        if (paymentRepo.existsByTransactionId(transactionId)) {
            throw new AlreadyExistException("This transaction ID has already been used");
        }

        Payment payment = new Payment();
        payment.setReservation(reservation);
        payment.setAmount(reservation.getDepositRequired());
        payment.setTransactionId(transactionId);
        payment.setSenderNumber(request.senderNumber().trim());
        Payment saved = paymentRepo.save(payment);

        // The hold is lifted while the hotel checks the payment, so the dates are not lost meanwhile
        reservation.setHoldExpiresAt(null);

        eventPublisher.publishEvent(AuditRequest.log(user, PAYMENT_SUBMITTED,
                "Guest submitted a MoMo payment",
                Map.of("booking code", reservation.getBookingCode(),
                        "amount", saved.getAmount().toPlainString())));

        return paymentMapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public List<PaymentResponse> getMyPayments(UUID userId, UUID reservationId) {
        reservationRepo.findDetailedById(reservationId)
                .filter(found -> userId.equals(found.getGuest().getUserId()))
                .orElseThrow(() -> new NotFoundException("Reservation not found"));

        return paymentRepo.findByReservationIdOrderByCreatedAtAsc(reservationId).stream()
                .map(paymentMapper::toDto)
                .toList();
    }

    // ---- Staff side

    @Transactional(readOnly = true)
    public PageResponse<PaymentResponse> getAllPayments(PaymentFilter filter, Pageable pageable) {
        Page<PaymentResponse> payments = paymentRepo.findAll(withFilter(filter), pageable)
                .map(paymentMapper::toDto);
        return PageResponse.from(payments);
    }

    @Transactional(readOnly = true)
    public PaymentResponse getPayment(UUID paymentId) {
        Payment payment = paymentRepo.findDetailedById(paymentId)
                .orElseThrow(() -> new NotFoundException("Payment not found"));
        return paymentMapper.toDto(payment);
    }

    public PaymentResponse confirmPayment(UUID staffId, UUID paymentId) {
        User actor = authHelper.getUser(staffId);
        Payment payment = lockPayment(paymentId);
        requireStatus(payment, PaymentStatus.SUBMITTED, "Only a submitted payment can be confirmed");

        Reservation reservation = payment.getReservation();
        if (reservation.getStatus() != ReservationStatus.PENDING_PAYMENT) {
            throw new ValidationException("This reservation is no longer waiting for a payment");
        }

        payment.setStatus(PaymentStatus.CONFIRMED);
        payment.setDecidedAt(Instant.now());
        reservation.setStatus(ReservationStatus.CONFIRMED);
        reservation.setHoldExpiresAt(null);

        eventPublisher.publishEvent(AuditRequest.log(actor, PAYMENT_CONFIRMED,
                "Staff confirmed a MoMo payment, the reservation is confirmed",
                Map.of("booking code", reservation.getBookingCode(),
                        "amount", payment.getAmount().toPlainString())));

        return paymentMapper.toDto(payment);
    }

    public PaymentResponse rejectPayment(UUID staffId, UUID paymentId, RejectPaymentRequest request) {
        User actor = authHelper.getUser(staffId);
        Payment payment = lockPayment(paymentId);
        requireStatus(payment, PaymentStatus.SUBMITTED, "Only a submitted payment can be rejected");

        payment.setStatus(PaymentStatus.REJECTED);
        payment.setNote(request.reason().trim());
        payment.setDecidedAt(Instant.now());

        // The guest gets a fresh hold to send the money again
        Reservation reservation = payment.getReservation();
        if (reservation.getStatus() == ReservationStatus.PENDING_PAYMENT) {
            int holdMinutes = settingsService.loadSettings().getHoldMinutes();
            reservation.setHoldExpiresAt(Instant.now().plus(holdMinutes, ChronoUnit.MINUTES));
        }

        eventPublisher.publishEvent(AuditRequest.log(actor, PAYMENT_REJECTED,
                "Staff rejected a MoMo payment",
                Map.of("booking code", reservation.getBookingCode(),
                        "reason", payment.getNote())));

        return paymentMapper.toDto(payment);
    }

    // Staff sent the money back by MoMo and record its reference
    public PaymentResponse markRefunded(UUID staffId, UUID paymentId, RefundPaymentRequest request) {
        User actor = authHelper.getUser(staffId);
        Payment payment = lockPayment(paymentId);
        requireStatus(payment, PaymentStatus.REFUND_DUE, "This payment has no refund due");

        payment.setStatus(PaymentStatus.REFUNDED);
        payment.setNote(request.reference().trim());
        payment.setDecidedAt(Instant.now());

        eventPublisher.publishEvent(AuditRequest.log(actor, PAYMENT_REFUNDED,
                "Staff refunded a deposit",
                Map.of("booking code", payment.getReservation().getBookingCode(),
                        "amount", payment.getAmount().toPlainString())));

        return paymentMapper.toDto(payment);
    }

    // ---- Used when a reservation is canceled (the reservation row is already locked by the caller)

    // Returns the amount that is now due back to the guest. A payment still awaiting review blocks the
    // cancellation: staff must confirm or reject it first, so money is never left in limbo
    public BigDecimal settleOnCancellation(Reservation reservation, boolean refundDeposit) {
        if (paymentRepo.existsByReservationIdAndStatus(reservation.getId(), PaymentStatus.SUBMITTED)) {
            throw new ValidationException("A payment for this reservation is awaiting review, resolve it first");
        }

        BigDecimal refund = BigDecimal.ZERO;
        if (refundDeposit) {
            for (Payment payment : paymentRepo.findByReservationIdAndStatus(reservation.getId(), PaymentStatus.CONFIRMED)) {
                payment.setStatus(PaymentStatus.REFUND_DUE);
                refund = refund.add(payment.getAmount());
            }
        }
        return refund;
    }

    // Helpers...

    private Payment lockPayment(UUID paymentId) {
        UUID reservationId = paymentRepo.findReservationId(paymentId)
                .orElseThrow(() -> new NotFoundException("Payment not found"));

        reservationRepo.findByIdForUpdate(reservationId)
                .orElseThrow(() -> new NotFoundException("Reservation not found"));

        return paymentRepo.findByIdForUpdate(paymentId)
                .orElseThrow(() -> new NotFoundException("Payment not found"));
    }

    private static void requireStatus(Payment payment, PaymentStatus expected, String message) {
        if (payment.getStatus() != expected) {
            throw new ValidationException(message);
        }
    }
}
