package com.dev.hotelmanagement.features.shared.dto;

// What Cloudinary itself says about an uploaded file (read with the Admin API, never taken from the client)
public record CloudinaryAsset(
        String publicId,
        String secureUrl,
        String format,
        String type,
        long bytes
) {
}
