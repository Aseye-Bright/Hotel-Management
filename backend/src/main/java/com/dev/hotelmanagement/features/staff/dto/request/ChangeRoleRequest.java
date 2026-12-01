package com.dev.hotelmanagement.features.staff.dto.request;

import com.dev.hotelmanagement.features.user.enums.Role;
import jakarta.validation.constraints.NotNull;

public record ChangeRoleRequest(

        @NotNull(message = "Role is required")
        Role role
) {}
