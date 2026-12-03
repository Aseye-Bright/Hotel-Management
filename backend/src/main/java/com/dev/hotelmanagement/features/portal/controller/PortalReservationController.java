package com.dev.hotelmanagement.features.portal.controller;

import com.dev.hotelmanagement.features.portal.dto.request.CreateBookingRequest;
import com.dev.hotelmanagement.features.portal.dto.response.BookingResponse;
import com.dev.hotelmanagement.features.portal.service.PortalReservationService;
import com.dev.hotelmanagement.features.reservation.dto.response.ReservationResponse;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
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
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/portal/reservations")
@Tag(name = "Guest portal", description = "Guest-facing endpoints: sign up, profile, booking")
public class PortalReservationController {

    private final PortalReservationService portalReservationService;

    @PostMapping
    @PreAuthorize("hasRole('GUEST')")
    @Operation(summary = "Book a room online. The dates are held until the deposit is paid; the response says how to pay.")
    public ResponseEntity<ApiResponse<BookingResponse>> createBooking(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CreateBookingRequest request
    ) {
        BookingResponse response = portalReservationService.createBooking(principal.id(), request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Booking created, pay the deposit to confirm it", response));
    }

    @GetMapping
    @PreAuthorize("hasRole('GUEST')")
    @Operation(summary = "List my reservations, optionally by status.")
    public ResponseEntity<ApiResponse<PageResponse<ReservationResponse>>> getMyReservations(
            @AuthenticationPrincipal UserPrincipal principal,
            @ParameterObject @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
            @RequestParam(required = false) ReservationStatus status
    ) {
        PageResponse<ReservationResponse> response =
                portalReservationService.getMyReservations(principal.id(), status, pageable);
        return ResponseEntity.ok(ApiResponse.success("My reservations", response));
    }

    @GetMapping("/{reservationId}")
    @PreAuthorize("hasRole('GUEST')")
    @Operation(summary = "Get one of my reservations (with payment instructions while it awaits its deposit).")
    public ResponseEntity<ApiResponse<BookingResponse>> getMyReservation(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID reservationId
    ) {
        BookingResponse response = portalReservationService.getMyReservation(principal.id(), reservationId);
        return ResponseEntity.ok(ApiResponse.success("Reservation details", response));
    }
}
