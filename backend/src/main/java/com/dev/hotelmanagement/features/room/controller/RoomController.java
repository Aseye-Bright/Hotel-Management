package com.dev.hotelmanagement.features.room.controller;

import com.dev.hotelmanagement.features.room.dto.request.ChangeRoomStatusRequest;
import com.dev.hotelmanagement.features.room.dto.request.CreateRoomRequest;
import com.dev.hotelmanagement.features.room.dto.request.RoomFilterRequest;
import com.dev.hotelmanagement.features.room.dto.request.UpdateRoomRequest;
import com.dev.hotelmanagement.features.room.dto.response.RoomResponse;
import com.dev.hotelmanagement.features.room.service.RoomService;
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
@RequestMapping("/api/v1/rooms")
@Tag(name = "Rooms", description = "Room management endpoints")
public class RoomController {

    private final RoomService roomService;

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Create a room.")
    public ResponseEntity<ApiResponse<RoomResponse>> createRoom(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CreateRoomRequest request
    ) {
        RoomResponse response = roomService.createRoom(principal.id(), request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Room created", response));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Search rooms by type, status, price range, minimum capacity, room number or description.")
    public ResponseEntity<ApiResponse<PageResponse<RoomResponse>>> getAllRooms(
            @ParameterObject RoomFilterRequest filter,
            @ParameterObject
            @PageableDefault(sort = "roomNumber") Pageable pageable
    ) {
        PageResponse<RoomResponse> response = roomService.getAllRooms(filter, pageable);
        return ResponseEntity.ok(ApiResponse.success("Room list", response));
    }

    @GetMapping("/{roomId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Get a room by id.")
    public ResponseEntity<ApiResponse<RoomResponse>> getRoom(@PathVariable UUID roomId) {
        RoomResponse response = roomService.getRoom(roomId);
        return ResponseEntity.ok(ApiResponse.success("Room details", response));
    }

    @PutMapping("/{roomId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update a room's details and price.")
    public ResponseEntity<ApiResponse<RoomResponse>> updateRoom(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID roomId,
            @Valid @RequestBody UpdateRoomRequest request
    ) {
        RoomResponse response = roomService.updateRoom(principal.id(), roomId, request);
        return ResponseEntity.ok(ApiResponse.success("Room updated", response));
    }

    @PatchMapping("/{roomId}/status")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Change a room's status (AVAILABLE, CLEANING or MAINTENANCE).")
    public ResponseEntity<ApiResponse<RoomResponse>> changeStatus(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID roomId,
            @Valid @RequestBody ChangeRoomStatusRequest request
    ) {
        RoomResponse response = roomService.changeStatus(principal.id(), roomId, request);
        return ResponseEntity.ok(ApiResponse.success("Room status updated", response));
    }

    @DeleteMapping("/{roomId}")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Delete a room (soft delete).")
    public ResponseEntity<Void> deleteRoom(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID roomId
    ) {
        roomService.deleteRoom(principal.id(), roomId);
        return ResponseEntity.noContent().build();
    }
}