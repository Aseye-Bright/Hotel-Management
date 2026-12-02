package com.dev.hotelmanagement.features.shared.utils;

import com.cloudinary.Cloudinary;
import com.cloudinary.api.exceptions.NotFound;
import com.cloudinary.utils.ObjectUtils;
import com.dev.hotelmanagement.features.media.enums.MediaType;
import com.dev.hotelmanagement.features.shared.dto.CloudinaryAsset;
import com.dev.hotelmanagement.features.shared.dto.CloudinaryRequest;
import com.dev.hotelmanagement.features.shared.dto.CloudinaryResponse;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import java.io.IOException;
import java.time.Instant;
import java.util.Map;
import java.util.Optional;
import java.util.TreeMap;
import java.util.UUID;

import static com.dev.hotelmanagement.features.shared.constants.CloudinaryConstants.*;

@Slf4j
@Component
@RequiredArgsConstructor
public class CloudinaryUtils {

    @Value("${app.cloudinary.root.folder.name}")
    private String rootFolder;

    @Value("${app.cloudinary.upload.preset}")
    private String uploadPreset;

    private final Cloudinary cloudinary;

    public CloudinaryResponse generateUploadParams(CloudinaryRequest request) {
        long timeStamp = Instant.now().getEpochSecond();

        // The folder is part of the public id (instead of a separate folder param), so the id always carries
        // its owner's path whatever folder mode the Cloudinary account uses; the confirmation step relies on that
        String folderName = folderFor(request.mediaType(), request.id());
        String publicId = folderName + "/" + FILENAME_PREFIX + UUID.randomUUID().toString().replace("-", "");

        Map<String, Object> params = new TreeMap<>();
        params.put(PUBLIC_ID, publicId);
        params.put(TIME_STAMP, timeStamp);
        params.put(UPLOAD_PRESET, uploadPreset);
        params.put(ASSET_FOLDER, folderName);

        String signature = cloudinary.apiSignRequest(params, cloudinary.config.apiSecret, 1);

        return new CloudinaryResponse(
                signature,
                timeStamp,
                publicId,
                cloudinary.config.apiKey,
                cloudinary.config.cloudName,
                uploadPreset,
                folderName
        );
    }

    public String folderFor(MediaType mediaType, UUID ownerId) {
        return switch (mediaType) {
            case ROOM_PHOTO -> rootFolder + ROOM_PHOTOS_FOLDER;
        };
    }

    // Asks Cloudinary what it really stored under this public id; empty when nothing was uploaded
    public Optional<CloudinaryAsset> findImage(String publicId) {
        try {
            Map<?, ?> result = cloudinary.api().resource(publicId, ObjectUtils.asMap(RESOURCE_TYPE, IMAGE));
            Object bytes = result.get("bytes");

            return Optional.of(new CloudinaryAsset(
                    publicId,
                    (String) result.get("secure_url"),
                    (String) result.get("format"),
                    (String) result.get("type"),
                    bytes instanceof Number number ? number.longValue() : 0L
            ));
        } catch (NotFound e) {
            return Optional.empty();
        } catch (Exception e) {
            throw new IllegalStateException("Failed to read media from Cloudinary", e);
        }
    }

    public void deletePhotoFromCloud(String publicId) {
        try {
            Map<?, ?> result = cloudinary.uploader().destroy(publicId, ObjectUtils.asMap(INVALIDATE, true));

            if (!"ok".equals(result.get("result"))) {
                log.warn("Cloudinary did not delete {}: {}", publicId, result.get("result"));
            }
        } catch (IOException e) {
            throw new IllegalStateException("Failed to delete media", e);
        }
    }
}
