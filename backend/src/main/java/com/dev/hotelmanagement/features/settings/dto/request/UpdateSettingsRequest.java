package com.dev.hotelmanagement.features.settings.dto.request;

import com.dev.hotelmanagement.features.settings.enums.MomoNetwork;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record UpdateSettingsRequest(

        @NotBlank(message = "MoMo number is required")
        @Pattern(regexp = "^[+0-9\\-\\s]{9,15}$", message = "MoMo number must be 9 to 15 characters: digits, spaces, + or -")
        String momoNumber,

        @NotBlank(message = "MoMo account name is required")
        @Size(max = 100, message = "Account name must be at most 100 characters")
        String momoAccountName,

        @NotNull(message = "MoMo network is required")
        MomoNetwork momoNetwork,

        @NotNull(message = "Deposit percent is required")
        @Min(value = 10, message = "Deposit must be at least 10%")
        @Max(value = 100, message = "Deposit cannot be more than 100%")
        Integer depositPercent,

        @NotNull(message = "Hold minutes is required")
        @Min(value = 15, message = "The hold must be at least 15 minutes")
        @Max(value = 1440, message = "The hold cannot be longer than 24 hours")
        Integer holdMinutes,

        @NotNull(message = "Free cancellation hours is required")
        @Min(value = 0, message = "Free cancellation hours cannot be negative")
        @Max(value = 720, message = "Free cancellation cannot be more than 30 days")
        Integer freeCancellationHours
) {
}
