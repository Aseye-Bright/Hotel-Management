package com.dev.hotelmanagement.features.dashboard.dto.response;

import java.math.BigDecimal;
import java.time.LocalDate;

// occupancyRate is a percentage (74.3). averageDailyRate is revenue per occupied night,
// revPar is revenue per available room night
public record PeriodMetrics(
        LocalDate from,
        LocalDate to,
        long occupiedNights,
        BigDecimal roomRevenue,
        BigDecimal occupancyRate,
        BigDecimal averageDailyRate,
        BigDecimal revPar
) {
}
