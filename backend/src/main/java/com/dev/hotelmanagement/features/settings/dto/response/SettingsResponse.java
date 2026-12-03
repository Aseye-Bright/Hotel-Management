package com.dev.hotelmanagement.features.settings.dto.response;

import com.dev.hotelmanagement.features.settings.enums.MomoNetwork;

import java.time.Instant;

public record SettingsResponse(
        String momoNumber,
        String momoAccountName,
        MomoNetwork momoNetwork,
        int depositPercent,
        int holdMinutes,
        int freeCancellationHours,
        Instant updatedAt
) {
}
