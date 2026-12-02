package com.dev.hotelmanagement.features.shared.dto;

// What the client needs to upload straight to Cloudinary. Send exactly these fields with the file:
// api_key, timestamp, signature, public_id, upload_preset and asset_folder (the signature covers the last four).
public record CloudinaryResponse(
        String signature,
        long timeStamp,
        String customPublicId,
        String apiKey,
        String cloudName,
        String uploadPreset,
        String assetFolder
) {
}
