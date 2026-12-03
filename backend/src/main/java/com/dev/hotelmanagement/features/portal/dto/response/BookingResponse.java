package com.dev.hotelmanagement.features.portal.dto.response;

import com.dev.hotelmanagement.features.reservation.dto.response.ReservationResponse;

// payment is only filled while the booking is waiting for its deposit
public record BookingResponse(
        ReservationResponse reservation,
        PaymentInstructions payment
) {
}
