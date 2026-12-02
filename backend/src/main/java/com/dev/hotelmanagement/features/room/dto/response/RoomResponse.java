package com.dev.hotelmanagement.features.room.dto.response;

import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import com.dev.hotelmanagement.features.room.enums.RoomType;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record RoomResponse(
        UUID id,
        String roomNumber,
        RoomType type,
        RoomStatus status,
        BigDecimal pricePerNight,
        int capacity,
        String description,
        String thumbnailUrl,
        Instant createdAt,
        Instant updatedAt
) {}