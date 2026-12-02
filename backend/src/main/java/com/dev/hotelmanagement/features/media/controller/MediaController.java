package com.dev.hotelmanagement.features.media.controller;

import com.dev.hotelmanagement.features.media.dto.request.ConfirmMediaRequest;
import com.dev.hotelmanagement.features.media.dto.response.MediaResponse;
import com.dev.hotelmanagement.features.media.service.MediaService;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.CloudinaryResponse;
import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/rooms/{roomId}/images")
@Tag(name = "Room images", description = "Room photo endpoints (files go straight to Cloudinary)")
public class MediaController {

    private final MediaService mediaService;

    @PostMapping("/upload-params")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Step 1: get signed Cloudinary upload params for a room photo.")
    public ResponseEntity<ApiResponse<CloudinaryResponse>> getUploadParams(@PathVariable UUID roomId) {
        CloudinaryResponse response = mediaService.getRoomUploadParams(roomId);
        return ResponseEntity.ok(ApiResponse.success("Upload parameters", response));
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Step 3: confirm an uploaded photo by its public id (the server verifies it with Cloudinary).")
    public ResponseEntity<ApiResponse<MediaResponse>> addImage(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID roomId,
            @Valid @RequestBody ConfirmMediaRequest request
    ) {
        MediaResponse response = mediaService.addRoomImage(principal.id(), roomId, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Image added", response));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "List a room's images (at most 8, oldest first).")
    public ResponseEntity<ApiResponse<List<MediaResponse>>> getImages(@PathVariable UUID roomId) {
        List<MediaResponse> response = mediaService.getRoomImages(roomId);
        return ResponseEntity.ok(ApiResponse.success("Room images", response));
    }

    @PatchMapping("/{mediaId}/cover")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Make an image the room's cover photo.")
    public ResponseEntity<ApiResponse<MediaResponse>> setCover(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID roomId,
            @PathVariable UUID mediaId
    ) {
        MediaResponse response = mediaService.setCover(principal.id(), roomId, mediaId);
        return ResponseEntity.ok(ApiResponse.success("Cover image updated", response));
    }

    @DeleteMapping("/{mediaId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete an image (also removes the file from Cloudinary).")
    public ResponseEntity<Void> deleteImage(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID roomId,
            @PathVariable UUID mediaId
    ) {
        mediaService.deleteRoomImage(principal.id(), roomId, mediaId);
        return ResponseEntity.noContent().build();
    }
}
