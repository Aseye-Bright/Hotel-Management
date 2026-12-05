package com.dev.hotelmanagement.features.auth.controller;

import com.dev.hotelmanagement.features.auth.dto.request.*;
import com.dev.hotelmanagement.features.auth.dto.response.AuthResponse;
import com.dev.hotelmanagement.features.auth.dto.response.TokenResponse;
import com.dev.hotelmanagement.features.auth.service.AuthService;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/auth")
@Tag(name = "Authentication", description = "Handles user authentication, registration, and account security operations.")
public class AuthController {

    private final AuthService authService;

    /**
     * MAJOR AUTHENTICATION APIS HERE
     */

    @PostMapping("/login")
    @Operation(summary = "Authenticate user.")
    public ResponseEntity<ApiResponse<AuthResponse>> login(
            @Valid @RequestBody AuthRequest request
    ) {
        AuthResponse response = authService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login success", response));
    }

    @PostMapping("/google")
    @Operation(summary = "Authenticate with Google.")
    public ResponseEntity<ApiResponse<AuthResponse>> google(
            @Valid @RequestBody GoogleRequest request
    ) {
        AuthResponse response = authService.googleLogin(request);
        return ResponseEntity.ok(ApiResponse.success("Google login success", response));
    }

    @PostMapping("/logout")
    @Operation(summary = "Log out by revoking a refresh token.")
    public ResponseEntity<Void> logout(@Valid @RequestBody RefreshTokenRequest request) {
        authService.logout(request);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/refresh")
    @Operation(summary = "Refresh expired access token.")
    public ResponseEntity<ApiResponse<TokenResponse>> refresh(
            @Valid @RequestBody RefreshTokenRequest request
    ) {
        TokenResponse response = authService.refresh(request);
        return ResponseEntity.ok(ApiResponse.success("Token refresh success", response));
    }


    /**
     * EMAIL RELATED APIS HERE
     */

    @GetMapping("/verify-email")
    @Operation(summary = "Verify user's email address.")
    public ResponseEntity<Void> verifyEmail(
            @RequestParam
            @NotBlank(message = "Token is required")
            @Size(min = 43, max = 43, message = "Token must be exactly 43 characters")
            String token
    ) {
        authService.verifyEmail(token);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/resend-verification-email")
    @Operation(summary = "Resend email verification token.")
    public ResponseEntity<Void> resendVerificationEmail(
            @AuthenticationPrincipal UserPrincipal principal
    ) {
        authService.resendVerificationEmail(principal.id());
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/change-email")
    @Operation(summary = "Request verification token to change email")
    public ResponseEntity<Void> initiateEmailChange(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody EmailChangeRequest request
    ) {
        authService.initiateEmailChange(principal.id(), request);
        return ResponseEntity.noContent().build();
    }

    @GetMapping("/confirm-email")
    @Operation(summary = "Verify and change email")
    public ResponseEntity<Void> confirmEmailChange(
            @RequestParam
            @NotBlank(message = "Token is required")
            @Size(min = 43, max = 43, message = "Token must be exactly 43 characters")
            String token
    ) {
        authService.confirmEmailChange(token);
        return ResponseEntity.noContent().build();
    }

    /**
     * PASSWORD RELATED APIS HERE
     */

    @PostMapping("/forgot-password")
    @Operation(summary = "Request a password reset.")
    public ResponseEntity<Void> forgotPassword(
            @Valid @RequestBody ForgotPasswordRequest request
    ) {
        authService.initiatePasswordReset(request);
        return ResponseEntity.noContent().build();
    }

    @PostMapping("/reset-password")
    @Operation(summary = "Reset user's password using their password and otp.")
    public ResponseEntity<Void> resetPassword(
            @Valid @RequestBody ResetPasswordRequest request
    ) {
        authService.resetPassword(request);
        return ResponseEntity.noContent().build();
    }
}
