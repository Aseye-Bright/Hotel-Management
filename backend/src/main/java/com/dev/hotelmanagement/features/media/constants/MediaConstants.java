package com.dev.hotelmanagement.features.media.constants;

import java.util.Set;

public final class MediaConstants {

    private MediaConstants() {}

    public static final int MAX_ROOM_IMAGES = 8;
    public static final long MAX_IMAGE_BYTES = 5L * 1024 * 1024;
    public static final Set<String> ALLOWED_FORMATS = Set.of("jpg", "jpeg", "png", "webp");

    // Cloudinary's delivery type for normal public files
    public static final String UPLOADED_TYPE = "upload";
}
