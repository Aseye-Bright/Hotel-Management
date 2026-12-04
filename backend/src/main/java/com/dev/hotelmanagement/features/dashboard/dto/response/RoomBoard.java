package com.dev.hotelmanagement.features.dashboard.dto.response;

public record RoomBoard(
        long total,
        long available,
        long occupied,
        long cleaning,
        long maintenance
) {
}
