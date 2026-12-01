package com.dev.hotelmanagement.features.guest.controller;

import com.dev.hotelmanagement.features.guest.dto.request.CreateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.request.UpdateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.response.GuestResponse;
import com.dev.hotelmanagement.features.guest.filters.GuestFilter;
import com.dev.hotelmanagement.features.guest.service.GuestService;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/guests")
@Tag(name = "Guests", description = "Guest management endpoints")
public class GuestController {

    private final GuestService guestService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Create a guest.")
    public ResponseEntity<ApiResponse<GuestResponse>> createGuest(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CreateGuestRequest request
    ) {
        GuestResponse response = guestService.createGuest(principal.id(), request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Guest created", response));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Search guests by name, phone, email or ID number.")
    public ResponseEntity<ApiResponse<PageResponse<GuestResponse>>> getAllGuests(
            @ParameterObject @PageableDefault(sort = "lastName") Pageable pageable,
            @ParameterObject GuestFilter filter
    ) {
        PageResponse<GuestResponse> response = guestService.getAllGuests(filter, pageable);
        return ResponseEntity.ok(ApiResponse.success("Guest list", response));
    }

    @GetMapping("/{guestId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Get a guest by id.")
    public ResponseEntity<ApiResponse<GuestResponse>> getGuest(@PathVariable UUID guestId) {
        GuestResponse response = guestService.getGuest(guestId);
        return ResponseEntity.ok(ApiResponse.success("Guest details", response));
    }

    @PutMapping("/{guestId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Update a guest's details.")
    public ResponseEntity<ApiResponse<GuestResponse>> updateGuest(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID guestId,
            @Valid @RequestBody UpdateGuestRequest request
    ) {
        GuestResponse response = guestService.updateGuest(principal.id(), guestId, request);
        return ResponseEntity.ok(ApiResponse.success("Guest updated", response));
    }

    @DeleteMapping("/{guestId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete a guest (soft delete).")
    public ResponseEntity<Void> deleteGuest(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID guestId
    ) {
        guestService.deleteGuest(principal.id(), guestId);
        return ResponseEntity.noContent().build();
    }
}
