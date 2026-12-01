package com.dev.hotelmanagement.features.auth.dto.response;

import com.dev.hotelmanagement.features.user.dto.response.UserResponse;

public record AuthResponse(
        boolean authenticated,
        TokenResponse token,
        UserResponse userInfo
) {}
