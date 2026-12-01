package com.dev.hotelmanagement.features.room.dto.request;

import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import jakarta.validation.constraints.NotNull;

public record ChangeRoomStatusRequest(
        @NotNull
        RoomStatus status
) {}