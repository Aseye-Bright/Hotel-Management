package com.dev.hotelmanagement.features.dashboard.dto.response;

import java.time.LocalDate;

public record CalendarDay(
        LocalDate date,
        long arrivals,
        long departures,
        long occupiedRooms
) {
}
