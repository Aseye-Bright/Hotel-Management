package com.dev.hotelmanagement.features.settings.controller;

import com.dev.hotelmanagement.features.settings.dto.request.UpdateSettingsRequest;
import com.dev.hotelmanagement.features.settings.dto.response.SettingsResponse;
import com.dev.hotelmanagement.features.settings.service.SettingsService;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/settings")
@Tag(name = "Settings", description = "Hotel settings: MoMo payment details, deposit, hold and cancellation rules")
public class SettingsController {

    private final SettingsService settingsService;

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Get the hotel settings (defaults are created on first use).")
    public ResponseEntity<ApiResponse<SettingsResponse>> getSettings() {
        SettingsResponse response = settingsService.getSettings();
        return ResponseEntity.ok(ApiResponse.success("Hotel settings", response));
    }

    @PutMapping
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Update the MoMo number the guests pay to, and the deposit, hold and cancellation rules.")
    public ResponseEntity<ApiResponse<SettingsResponse>> updateSettings(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody UpdateSettingsRequest request
    ) {
        SettingsResponse response = settingsService.updateSettings(principal.id(), request);
        return ResponseEntity.ok(ApiResponse.success("Settings updated", response));
    }
}
