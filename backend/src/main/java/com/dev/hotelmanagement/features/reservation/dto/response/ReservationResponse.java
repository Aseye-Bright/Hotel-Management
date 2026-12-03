package com.dev.hotelmanagement.features.reservation.dto.response;

import com.dev.hotelmanagement.features.reservation.enums.ReservationSource;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record ReservationResponse(
        UUID id,
        UUID guestId,
        String guestName,
        UUID roomId,
        String roomNumber,
        LocalDate checkInDate,
        LocalDate checkOutDate,
        int nights,
        int numberOfGuests,
        ReservationStatus status,
        BigDecimal pricePerNight,
        BigDecimal totalAmount,
        String notes,
        ReservationSource source,
        String bookingCode,
        Instant holdExpiresAt,
        BigDecimal depositRequired,
        Instant checkedInAt,
        Instant checkedOutAt,
        Instant createdAt,
        Instant updatedAt
) {
}
