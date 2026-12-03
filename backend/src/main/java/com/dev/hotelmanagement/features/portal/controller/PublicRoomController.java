package com.dev.hotelmanagement.features.portal.controller;

import com.dev.hotelmanagement.features.portal.dto.response.PublicRoomDetailResponse;
import com.dev.hotelmanagement.features.portal.dto.response.PublicRoomResponse;
import com.dev.hotelmanagement.features.portal.filters.PublicRoomFilter;
import com.dev.hotelmanagement.features.portal.service.PublicRoomService;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.util.UUID;

// Public: no login needed (see PUBLIC_URLS in SecurityConstants), so nothing internal may be returned here
@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/public/rooms")
@Tag(name = "Public rooms", description = "Browse rooms without logging in")
public class PublicRoomController {

    private final PublicRoomService publicRoomService;

    @GetMapping
    @Operation(summary = "Search rooms by dates (yyyy-MM-dd, both or none), type, price range and number of guests.")
    public ResponseEntity<ApiResponse<PageResponse<PublicRoomResponse>>> searchRooms(
            @ParameterObject @PageableDefault(sort = "pricePerNight") Pageable pageable,
            @ParameterObject PublicRoomFilter filter
    ) {
        PageResponse<PublicRoomResponse> response = publicRoomService.searchRooms(filter, pageable);
        return ResponseEntity.ok(ApiResponse.success("Available rooms", response));
    }

    @GetMapping("/{roomId}")
    @Operation(summary = "Get a room with all its photos; with dates it also says whether the room is free.")
    public ResponseEntity<ApiResponse<PublicRoomDetailResponse>> getRoom(
            @PathVariable UUID roomId,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkInDate,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOutDate
    ) {
        PublicRoomDetailResponse response = publicRoomService.getRoom(roomId, checkInDate, checkOutDate);
        return ResponseEntity.ok(ApiResponse.success("Room details", response));
    }
}
