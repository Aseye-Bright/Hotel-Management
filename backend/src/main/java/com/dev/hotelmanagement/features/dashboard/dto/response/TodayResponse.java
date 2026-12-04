package com.dev.hotelmanagement.features.dashboard.dto.response;

import java.time.Instant;
import java.time.LocalDate;
import java.util.List;

public record TodayResponse(
        LocalDate date,
        Instant generatedAt,
        RoomBoard rooms,
        long inHouse,
        List<StayItem> arrivals,
        List<StayItem> departures,
        AttentionCounts attention
) {
}
