package com.dev.hotelmanagement.features.shared.dto;

import com.dev.hotelmanagement.features.media.enums.MediaType;
import com.dev.hotelmanagement.features.room.model.Room;

import java.util.UUID;

public record CloudinaryRequest(
        UUID id,
        MediaType mediaType
) {
    public static CloudinaryRequest roomId(Room room) {
        return new CloudinaryRequest(room.getId(), MediaType.ROOM_PHOTO);
    }
}
