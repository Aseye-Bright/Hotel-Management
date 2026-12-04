package com.dev.hotelmanagement.features.dashboard.dto.response;

import com.dev.hotelmanagement.features.dashboard.enums.Granularity;

import java.math.BigDecimal;
import java.time.LocalDate;
import java.util.List;

// previous is the same number of days right before the period.
// revenueChangePercent is null when the previous revenue was zero
public record OverviewResponse(
        LocalDate from,
        LocalDate to,
        Granularity granularity,
        int days,
        int rooms,
        PeriodMetrics current,
        PeriodMetrics previous,
        BigDecimal revenueChangePercent,
        BigDecimal occupancyChangePoints,
        List<SeriesPoint> series,
        List<RoomTypeStat> byRoomType,
        BookingStats bookings,
        MoneyStats money
) {
}
