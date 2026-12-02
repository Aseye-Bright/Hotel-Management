package com.dev.hotelmanagement.features.reservation.controller;

import com.dev.hotelmanagement.features.reservation.dto.request.CreateReservationRequest;
import com.dev.hotelmanagement.features.reservation.dto.response.ReservationResponse;
import com.dev.hotelmanagement.features.reservation.filters.ReservationFilter;
import com.dev.hotelmanagement.features.reservation.service.ReservationService;
import com.dev.hotelmanagement.features.room.dto.response.RoomResponse;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/reservations")
@Tag(name = "Reservations", description = "Reservation management endpoints")
public class ReservationController {

    private final ReservationService reservationService;

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Create a reservation (rejects overlapping bookings for the same room).")
    public ResponseEntity<ApiResponse<ReservationResponse>> createReservation(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CreateReservationRequest request
    ) {
        ReservationResponse response = reservationService.createReservation(principal.id(), request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Reservation created", response));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Search reservations by guest, room, status or a date window (yyyy-MM-dd).")
    public ResponseEntity<ApiResponse<PageResponse<ReservationResponse>>> getAllReservations(
            @ParameterObject @PageableDefault(sort = "checkInDate", direction = Sort.Direction.DESC) Pageable pageable,
            @ParameterObject ReservationFilter filter
    ) {
        PageResponse<ReservationResponse> response = reservationService.getAllReservations(filter, pageable);
        return ResponseEntity.ok(ApiResponse.success("Reservation list", response));
    }

    @GetMapping("/available-rooms")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "List rooms free for the whole stay (dates as yyyy-MM-dd), optionally by minimum capacity.")
    public ResponseEntity<ApiResponse<PageResponse<RoomResponse>>> getAvailableRooms(
            @ParameterObject @PageableDefault(sort = "roomNumber") Pageable pageable,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkInDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOutDate,
            @RequestParam(required = false) Integer minCapacity
    ) {
        PageResponse<RoomResponse> response =
                reservationService.getAvailableRooms(checkInDate, checkOutDate, minCapacity, pageable);
        return ResponseEntity.ok(ApiResponse.success("Available rooms", response));
    }

    @GetMapping("/{reservationId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Get a reservation by id.")
    public ResponseEntity<ApiResponse<ReservationResponse>> getReservation(@PathVariable UUID reservationId) {
        ReservationResponse response = reservationService.getReservation(reservationId);
        return ResponseEntity.ok(ApiResponse.success("Reservation details", response));
    }

    @PatchMapping("/{reservationId}/cancel")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Cancel a confirmed reservation.")
    public ResponseEntity<ApiResponse<ReservationResponse>> cancelReservation(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID reservationId
    ) {
        ReservationResponse response = reservationService.cancelReservation(principal.id(), reservationId);
        return ResponseEntity.ok(ApiResponse.success("Reservation cancelled", response));
    }

    @PatchMapping("/{reservationId}/check-in")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Check a guest in (room must be AVAILABLE, it becomes OCCUPIED).")
    public ResponseEntity<ApiResponse<ReservationResponse>> checkIn(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID reservationId
    ) {
        ReservationResponse response = reservationService.checkIn(principal.id(), reservationId);
        return ResponseEntity.ok(ApiResponse.success("Guest checked in", response));
    }

    @PatchMapping("/{reservationId}/check-out")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Check a guest out (the room becomes CLEANING).")
    public ResponseEntity<ApiResponse<ReservationResponse>> checkOut(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID reservationId
    ) {
        ReservationResponse response = reservationService.checkOut(principal.id(), reservationId);
        return ResponseEntity.ok(ApiResponse.success("Guest checked out", response));
    }
}
