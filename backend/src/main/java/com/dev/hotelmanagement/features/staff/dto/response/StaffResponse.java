package com.dev.hotelmanagement.features.staff.dto.response;

import com.dev.hotelmanagement.features.user.enums.Role;

import java.time.Instant;
import java.util.UUID;

public record StaffResponse(
        UUID id,
        String email,
        String firstName,
        String lastName,
        Role role,
        boolean emailVerified,
        boolean hasPassword,
        Instant createdAt
) {}
