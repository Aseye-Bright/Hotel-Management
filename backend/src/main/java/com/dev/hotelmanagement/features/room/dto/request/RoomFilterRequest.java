package com.dev.hotelmanagement.features.room.dto.request;

import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import com.dev.hotelmanagement.features.room.enums.RoomType;

import java.math.BigDecimal;

// Every field is optional; only the ones sent are applied as filters
public record RoomFilterRequest(
        RoomType type,
        RoomStatus status,
        BigDecimal minPrice,
        BigDecimal maxPrice,
        Integer minCapacity,
        String roomNumber,
        String description
) {}