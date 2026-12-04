package com.dev.hotelmanagement.features.dashboard.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

// periodStart is the day, or the first day of the month for monthly points
public record SeriesPoint(
        LocalDate periodStart,
        long occupiedNights,
        BigDecimal roomRevenue,
        BigDecimal occupancyRate
) {
}
