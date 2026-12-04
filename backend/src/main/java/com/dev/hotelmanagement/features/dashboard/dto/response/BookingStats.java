package com.dev.hotelmanagement.features.dashboard.dto.response;

import java.math.BigDecimal;

// Bookings created in the period. canceled counts those that ended up canceled
public record BookingStats(
        long created,
        long online,
        long staff,
        long cancelled,
        BigDecimal cancellationRate,
        long previousCreated
) {
}
