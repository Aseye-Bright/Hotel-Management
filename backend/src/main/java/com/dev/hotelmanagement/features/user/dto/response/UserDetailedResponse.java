package com.dev.hotelmanagement.features.user.dto.response;

import com.dev.hotelmanagement.features.user.enums.Role;

import java.time.Instant;
import java.util.UUID;

public record UserDetailedResponse(
        UUID id,
        String email,
        String firstName,
        String lastName,
        String picture,
        boolean emailVerified,
        String provider,
        boolean hasPassword,
        Instant createdAt,
        Role role
) {
}
