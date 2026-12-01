package com.dev.hotelmanagement.features.room.dto.request;

import com.dev.hotelmanagement.features.room.enums.RoomType;
import jakarta.validation.constraints.*;

import java.math.BigDecimal;

public record UpdateRoomRequest(
        @NotBlank @Size(max = 20)
        String roomNumber,

        @NotNull
        RoomType type,

        @NotNull @DecimalMin(value = "0.01") @Digits(integer = 8, fraction = 2)
        BigDecimal pricePerNight,

        @NotNull @Min(1) @Max(20)
        Integer capacity,

        @Size(max = 500)
        String description
) {}