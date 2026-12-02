package com.dev.hotelmanagement.features.reservation.dto.request;

import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;
import java.util.UUID;

public record CreateReservationRequest(

        @NotNull(message = "Guest is required")
        UUID guestId,

        @NotNull(message = "Room is required")
        UUID roomId,

        @NotNull(message = "Check-in date is required")
        LocalDate checkInDate,

        @NotNull(message = "Check-out date is required")
        LocalDate checkOutDate,

        @NotNull(message = "Number of guests is required")
        @Min(value = 1, message = "At least 1 guest is required")
        Integer numberOfGuests,

        @Size(max = 500, message = "Notes must be at most 500 characters")
        String notes
) {
}
