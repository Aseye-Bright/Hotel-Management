package com.dev.hotelmanagement.features.dashboard.dto.response;

import java.util.List;

public record CalendarResponse(
        String month,
        int rooms,
        List<CalendarDay> days
) {
}
