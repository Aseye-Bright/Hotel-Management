package com.dev.hotelmanagement.features.media.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.media.dto.request.ConfirmMediaRequest;
import com.dev.hotelmanagement.features.media.dto.response.MediaResponse;
import com.dev.hotelmanagement.features.media.enums.MediaType;
import com.dev.hotelmanagement.features.media.enums.OwnerType;
import com.dev.hotelmanagement.features.media.model.Media;
import com.dev.hotelmanagement.features.media.repo.MediaRepo;
import com.dev.hotelmanagement.features.room.model.Room;
import com.dev.hotelmanagement.features.room.repo.RoomRepo;
import com.dev.hotelmanagement.features.shared.dto.CloudinaryAsset;
import com.dev.hotelmanagement.features.shared.dto.CloudinaryRequest;
import com.dev.hotelmanagement.features.shared.dto.CloudinaryResponse;
import com.dev.hotelmanagement.features.shared.exceptions.custom.AlreadyExistException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.NotFoundException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import com.dev.hotelmanagement.features.shared.utils.CloudinaryUtils;
import com.dev.hotelmanagement.features.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Locale;
import java.util.Map;
import java.util.Objects;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;
import static com.dev.hotelmanagement.features.media.constants.MediaConstants.*;

@Service
@Transactional
@RequiredArgsConstructor
public class MediaService {

    private final MediaRepo mediaRepo;
    private final RoomRepo roomRepo;
    private final CloudinaryUtils cloudinaryUtils;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    // Step 1: the client asks for signed upload params
    @Transactional(readOnly = true)
    public CloudinaryResponse getRoomUploadParams(UUID roomId) {
        Room room = findRoom(roomId);

        if (mediaRepo.countByOwnerIdAndOwnerType(room.getId(), OwnerType.ROOM) >= MAX_ROOM_IMAGES) {
            throw new ValidationException("A room can have at most " + MAX_ROOM_IMAGES + " images");
        }

        return cloudinaryUtils.generateUploadParams(CloudinaryRequest.roomId(room));
    }

    // Step 2 (the upload itself) goes from the client straight to Cloudinary.
    // Step 3: the client confirms with the public id only; everything else is read back from Cloudinary
    public MediaResponse addRoomImage(UUID staffId, UUID roomId, ConfirmMediaRequest request) {
        User actor = authHelper.getUser(staffId);
        findRoom(roomId);
        String publicId = request.publicId().trim();

        // The id must sit in this room's own folder, so a room can never claim some other asset of the account
        if (!publicId.startsWith(cloudinaryUtils.folderFor(MediaType.ROOM_PHOTO, roomId) + "/")) {
            throw new ValidationException("This file does not belong to this room");
        }

        // Slow network call, done before the room row is locked
        CloudinaryAsset asset = cloudinaryUtils.findImage(publicId)
                .orElseThrow(() -> new NotFoundException("Uploaded file not found, upload it first"));

        String problem = imageProblem(asset);
        if (problem != null) {
            cloudinaryUtils.deletePhotoFromCloud(publicId);
            throw new ValidationException(problem);
        }

        Room room = lockRoom(roomId);

        if (mediaRepo.existsByBucketKey(publicId)) {
            throw new AlreadyExistException("This image is already added");
        }
        if (mediaRepo.countByOwnerIdAndOwnerType(room.getId(), OwnerType.ROOM) >= MAX_ROOM_IMAGES) {
            cloudinaryUtils.deletePhotoFromCloud(publicId);
            throw new ValidationException("A room can have at most " + MAX_ROOM_IMAGES + " images");
        }

        Media media = new Media();
        media.setBucketKey(publicId);
        media.setUrl(asset.secureUrl());
        media.setOwnerId(room.getId());
        media.setOwnerType(OwnerType.ROOM);
        media.setMediaType(MediaType.ROOM_PHOTO);
        Media saved = mediaRepo.save(media);

        // The first image becomes the cover
        if (room.getThumbnailUrl() == null) room.setThumbnailUrl(saved.getUrl());

        eventPublisher.publishEvent(AuditRequest.log(actor, ROOM_IMAGE_ADDED,
                "Staff added a room image",
                Map.of("room number", room.getRoomNumber())));

        return MediaResponse.from(saved, Objects.equals(saved.getUrl(), room.getThumbnailUrl()));
    }

    @Transactional(readOnly = true)
    public List<MediaResponse> getRoomImages(UUID roomId) {
        Room room = findRoom(roomId);

        return mediaRepo.findByOwnerIdAndOwnerTypeOrderByCreatedAtAsc(room.getId(), OwnerType.ROOM)
                .stream()
                .map(media -> MediaResponse.from(media, Objects.equals(media.getUrl(), room.getThumbnailUrl())))
                .toList();
    }

    public MediaResponse setCover(UUID staffId, UUID roomId, UUID mediaId) {
        User actor = authHelper.getUser(staffId);
        Room room = lockRoom(roomId);
        Media media = findRoomMedia(mediaId, roomId);

        if (Objects.equals(media.getUrl(), room.getThumbnailUrl())) {
            throw new ValidationException("This image is already the cover");
        }

        room.setThumbnailUrl(media.getUrl());

        eventPublisher.publishEvent(AuditRequest.log(actor, ROOM_COVER_CHANGED,
                "Staff changed a room's cover image",
                Map.of("room number", room.getRoomNumber())));

        return MediaResponse.from(media, true);
    }

    public void deleteRoomImage(UUID staffId, UUID roomId, UUID mediaId) {
        User actor = authHelper.getUser(staffId);
        Room room = lockRoom(roomId);
        Media media = findRoomMedia(mediaId, roomId);

        // If the cover goes, the oldest remaining image takes over (or none)
        if (Objects.equals(media.getUrl(), room.getThumbnailUrl())) {
            String next = mediaRepo
                    .findFirstByOwnerIdAndOwnerTypeAndIdNotOrderByCreatedAtAsc(roomId, OwnerType.ROOM, mediaId)
                    .map(Media::getUrl)
                    .orElse(null);
            room.setThumbnailUrl(next);
        }

        mediaRepo.delete(media);

        // Last, so a failure above never leaves the file deleted while its row survives
        cloudinaryUtils.deletePhotoFromCloud(media.getBucketKey());

        eventPublisher.publishEvent(AuditRequest.log(actor, ROOM_IMAGE_DELETED,
                "Staff deleted a room image",
                Map.of("room number", room.getRoomNumber())));
    }

    // Helpers...

    private Room findRoom(UUID roomId) {
        return roomRepo.findByIdAndDeletedAtIsNull(roomId)
                .orElseThrow(() -> new NotFoundException("Room not found"));
    }

    private Room lockRoom(UUID roomId) {
        return roomRepo.findByIdForUpdate(roomId)
                .orElseThrow(() -> new NotFoundException("Room not found"));
    }

    private Media findRoomMedia(UUID mediaId, UUID roomId) {
        return mediaRepo.findByIdAndOwnerIdAndOwnerType(mediaId, roomId, OwnerType.ROOM)
                .orElseThrow(() -> new NotFoundException("Image not found"));
    }

    private static String imageProblem(CloudinaryAsset asset) {
        if (!UPLOADED_TYPE.equals(asset.type())) {
            return "Only public uploads are accepted";
        }
        if (asset.format() == null || !ALLOWED_FORMATS.contains(asset.format().toLowerCase(Locale.ROOT))) {
            return "Only JPEG, PNG or WebP images are allowed";
        }
        if (asset.bytes() > MAX_IMAGE_BYTES) {
            return "Image must be at most 5 MB";
        }
        return null;
    }
}
