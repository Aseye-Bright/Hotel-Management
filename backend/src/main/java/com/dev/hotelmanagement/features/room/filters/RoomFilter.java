package com.dev.hotelmanagement.features.room.filters;

import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import com.dev.hotelmanagement.features.room.enums.RoomType;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class RoomFilter {

    private RoomType type;
    private RoomStatus status;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private Integer minCapacity;
    private String roomNumber;
    private String description;
}