package com.dev.hotelmanagement.features.guest.dto.response;

import com.dev.hotelmanagement.features.guest.enums.GuestIdType;

import java.time.Instant;
import java.util.UUID;

public record GuestResponse(
        UUID id,
        String firstName,
        String lastName,
        String phone,
        String email,
        GuestIdType idType,
        String idNumber,
        Instant createdAt,
        Instant updatedAt
) {
}
