package com.dev.hotelmanagement.features.reservation.service;

import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.repo.ReservationRepo;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.UUID;

// Frees the dates of online bookings whose payment hold ran out. @EnableScheduling already sits on TokenCleanupJob.
// A booking whose deposit was submitted has no hold (holdExpiresAt is null), so it is never picked up here
@Slf4j
@Component
@RequiredArgsConstructor
public class ReservationExpiryJob {

    private final ReservationRepo reservationRepo;

    @Scheduled(fixedDelay = 60_000)
    @Transactional
    public void cancelExpiredHolds() {
        Instant now = Instant.now();

        for (UUID id : reservationRepo.findExpiredHoldIds(ReservationStatus.PENDING_PAYMENT, now)) {
            // Locked and re-checked: the guest may have paid or staff may have canceled since the query
            reservationRepo.findByIdForUpdate(id)
                    .filter(reservation -> reservation.getStatus() == ReservationStatus.PENDING_PAYMENT)
                    .filter(reservation -> reservation.getHoldExpiresAt() != null
                            && reservation.getHoldExpiresAt().isBefore(now))
                    .ifPresent(reservation -> {
                        reservation.setStatus(ReservationStatus.CANCELLED);
                        log.info("Payment hold expired, reservation {} cancelled", reservation.getBookingCode());
                    });
        }
    }
}
