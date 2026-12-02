package com.dev.hotelmanagement.features.media.dto.response;

import com.dev.hotelmanagement.features.media.model.Media;

import java.time.Instant;
import java.util.UUID;

public record MediaResponse(
        UUID id,
        String url,
        boolean cover,
        Instant createdAt
) {
    public static MediaResponse from(Media media, boolean cover) {
        return new MediaResponse(media.getId(), media.getUrl(), cover, media.getCreatedAt());
    }
}
