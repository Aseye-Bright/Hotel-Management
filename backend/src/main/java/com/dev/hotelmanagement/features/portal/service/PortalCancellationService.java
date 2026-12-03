package com.dev.hotelmanagement.features.portal.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.payment.service.PaymentService;
import com.dev.hotelmanagement.features.portal.dto.response.CancellationResponse;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.mapper.ReservationMapper;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.reservation.repo.ReservationRepo;
import com.dev.hotelmanagement.features.settings.model.HotelSettings;
import com.dev.hotelmanagement.features.settings.service.SettingsService;
import com.dev.hotelmanagement.features.shared.exceptions.custom.NotFoundException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import com.dev.hotelmanagement.features.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.RESERVATION_CANCELLED;

@Service
@Transactional
@RequiredArgsConstructor
public class PortalCancellationService {

    private final ReservationRepo reservationRepo;
    private final ReservationMapper reservationMapper;
    private final PaymentService paymentService;
    private final SettingsService settingsService;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    // Free cancellation (deposit refunded) up to the configured number of hours before the check-in date starts;
    // later than that the deposit is kept
    public CancellationResponse cancelMyReservation(UUID userId, UUID reservationId) {
        User user = authHelper.getUser(userId);
        Reservation reservation = reservationRepo.findByIdForUpdate(reservationId)
                .filter(found -> userId.equals(found.getGuest().getUserId()))
                .orElseThrow(() -> new NotFoundException("Reservation not found"));

        if (reservation.getStatus() != ReservationStatus.PENDING_PAYMENT
                && reservation.getStatus() != ReservationStatus.CONFIRMED) {
            throw new ValidationException("Only a pending or confirmed reservation can be cancelled");
        }

        boolean refundable = isFreeCancellation(reservation, settingsService.loadSettings());
        BigDecimal refund = paymentService.settleOnCancellation(reservation, refundable);

        reservation.setStatus(ReservationStatus.CANCELLED);
        reservation.setHoldExpiresAt(null);

        eventPublisher.publishEvent(AuditRequest.log(user, RESERVATION_CANCELLED,
                "Guest cancelled a booking",
                Map.of("booking code", String.valueOf(reservation.getBookingCode()),
                        "room number", reservation.getRoom().getRoomNumber(),
                        "refund due", refund.toPlainString())));

        return new CancellationResponse(reservationMapper.toDto(reservation), refund);
    }

    // Helpers...

    private static boolean isFreeCancellation(Reservation reservation, HotelSettings settings) {
        Instant deadline = reservation.getCheckInDate()
                .atStartOfDay(ZoneId.systemDefault())
                .toInstant()
                .minus(settings.getFreeCancellationHours(), ChronoUnit.HOURS);
        return !Instant.now().isAfter(deadline);
    }
}
