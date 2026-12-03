package com.dev.hotelmanagement.features.portal.dto.response;

import com.dev.hotelmanagement.features.room.enums.RoomType;
import com.dev.hotelmanagement.features.room.model.Room;

import java.math.BigDecimal;
import java.util.UUID;

// What a visitor may see of a room: no status, no timestamps, nothing internal.
// nights and totalPrice are only filled when the search had dates
public record PublicRoomResponse(
        UUID id,
        String roomNumber,
        RoomType type,
        BigDecimal pricePerNight,
        int capacity,
        String description,
        String thumbnailUrl,
        Integer nights,
        BigDecimal totalPrice
) {
    public static PublicRoomResponse from(Room room, Integer nights) {
        BigDecimal total = nights == null ? null : room.getPricePerNight().multiply(BigDecimal.valueOf(nights));

        return new PublicRoomResponse(
                room.getId(),
                room.getRoomNumber(),
                room.getType(),
                room.getPricePerNight(),
                room.getCapacity(),
                room.getDescription(),
                room.getThumbnailUrl(),
                nights,
                total
        );
    }
}
