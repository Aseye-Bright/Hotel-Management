package com.dev.hotelmanagement.features.user.dto.response;

import com.dev.hotelmanagement.features.user.enums.Role;

import java.util.UUID;

public record UserResponse(
        UUID id,
        String email,
        String firstName,
        String lastName,
        String picture,
        boolean emailVerified,
        Role role
) {}
