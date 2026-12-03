package com.dev.hotelmanagement.features.portal.dto.response;

import java.util.List;

// images: the cover first, then the rest. available is only filled when dates were given
public record PublicRoomDetailResponse(
        PublicRoomResponse room,
        List<String> images,
        Boolean available
) {
}
