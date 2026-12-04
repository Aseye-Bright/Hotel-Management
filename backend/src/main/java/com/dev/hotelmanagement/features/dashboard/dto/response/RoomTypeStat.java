package com.dev.hotelmanagement.features.dashboard.dto.response;

import com.dev.hotelmanagement.features.room.enums.RoomType;

import java.math.BigDecimal;

public record RoomTypeStat(
        RoomType type,
        long occupiedNights,
        BigDecimal roomRevenue
) {
}
