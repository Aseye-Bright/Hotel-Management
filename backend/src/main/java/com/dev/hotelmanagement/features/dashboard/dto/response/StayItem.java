package com.dev.hotelmanagement.features.dashboard.dto.response;

import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.model.Reservation;

import java.time.LocalDate;
import java.util.UUID;

public record StayItem(
        UUID reservationId,
        String bookingCode,
        String guestName,
        String roomNumber,
        ReservationStatus status,
        LocalDate checkInDate,
        LocalDate checkOutDate,
        int numberOfGuests
) {
    public static StayItem from(Reservation reservation) {
        return new StayItem(
                reservation.getId(),
                reservation.getBookingCode(),
                reservation.getGuest().getFirstName() + " " + reservation.getGuest().getLastName(),
                reservation.getRoom().getRoomNumber(),
                reservation.getStatus(),
                reservation.getCheckInDate(),
                reservation.getCheckOutDate(),
                reservation.getNumberOfGuests()
        );
    }
}
