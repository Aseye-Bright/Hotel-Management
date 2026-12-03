package com.dev.hotelmanagement.features.portal.controller;

import com.dev.hotelmanagement.features.auth.dto.response.AuthResponse;
import com.dev.hotelmanagement.features.guest.dto.response.GuestResponse;
import com.dev.hotelmanagement.features.portal.dto.request.RegisterGuestRequest;
import com.dev.hotelmanagement.features.portal.dto.request.SaveProfileRequest;
import com.dev.hotelmanagement.features.portal.service.PortalAccountService;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/portal")
@Tag(name = "Guest portal", description = "Guest-facing endpoints: sign up, profile, booking")
public class PortalAccountController {

    private final PortalAccountService portalAccountService;

    @PostMapping("/auth/register")
    @Operation(summary = "Register a guest account (a verification email is sent). Log in afterwards with /api/v1/auth/login.")
    public ResponseEntity<ApiResponse<AuthResponse>> register(
            @Valid @RequestBody RegisterGuestRequest request
    ) {
        AuthResponse response = portalAccountService.registerGuest(request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Account created", response));
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('GUEST')")
    @Operation(summary = "Get the guest's own profile (404 until it has been completed).")
    public ResponseEntity<ApiResponse<GuestResponse>> getProfile(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        GuestResponse response = portalAccountService.getProfile(principal.id());
        return ResponseEntity.ok(ApiResponse.success("Profile details", response));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('GUEST')")
    @Operation(summary = "Complete or update the guest's profile (name, phone, ID type and number).")
    public ResponseEntity<ApiResponse<GuestResponse>> saveProfile(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody SaveProfileRequest request
    ) {
        GuestResponse response = portalAccountService.saveProfile(principal.id(), request);
        return ResponseEntity.ok(ApiResponse.success("Profile saved", response));
    }
}
