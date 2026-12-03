package com.dev.hotelmanagement.features.portal.dto.response;

import com.dev.hotelmanagement.features.reservation.dto.response.ReservationResponse;

import java.math.BigDecimal;

// refundAmount is what the hotel owes back (0 when there was nothing to refund or the deposit is kept)
public record CancellationResponse(
        ReservationResponse reservation,
        BigDecimal refundAmount
) {
}
