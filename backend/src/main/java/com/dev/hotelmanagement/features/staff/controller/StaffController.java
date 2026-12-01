package com.dev.hotelmanagement.features.staff.controller;

import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import com.dev.hotelmanagement.features.staff.dto.request.ChangeRoleRequest;
import com.dev.hotelmanagement.features.staff.dto.request.CreateStaffRequest;
import com.dev.hotelmanagement.features.staff.dto.response.StaffResponse;
import com.dev.hotelmanagement.features.staff.service.StaffService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/staff")
@PreAuthorize("hasRole('ADMIN')")
@Tag(name = "Staff", description = "Admin-only staff account management")
public class StaffController {

    private final StaffService staffService;

    @PostMapping
    @Operation(summary = "Create a staff account and email an invite to set a password.")
    public ResponseEntity<ApiResponse<StaffResponse>> createStaff(
            @AuthenticationPrincipal UserPrincipal principal,
            @Valid @RequestBody CreateStaffRequest request
    ) {
        StaffResponse response = staffService.createStaff(principal.id(), request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Staff account created", response));
    }

    @GetMapping
    @Operation(summary = "List active staff accounts.")
    public ResponseEntity<ApiResponse<PageResponse<StaffResponse>>> getAllStaff(
            @ParameterObject
            @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable
    ) {
        PageResponse<StaffResponse> response = staffService.getAllStaff(pageable);
        return ResponseEntity.ok(ApiResponse.success("Staff list", response));
    }

    @PatchMapping("/{staffId}/role")
    @Operation(summary = "Change a staff member's role.")
    public ResponseEntity<ApiResponse<StaffResponse>> changeRole(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID staffId,
            @Valid @RequestBody ChangeRoleRequest request
    ) {
        StaffResponse response = staffService.changeRole(principal.id(), staffId, request);
        return ResponseEntity.ok(ApiResponse.success("Staff role updated", response));
    }

    @PostMapping("/{staffId}/resend-invite")
    @Operation(summary = "Resend the set-password invite to a staff member who has no password yet.")
    public ResponseEntity<Void> resendInvite(@PathVariable UUID staffId) {
        staffService.resendInvite(staffId);
        return ResponseEntity.noContent().build();
    }

    @DeleteMapping("/{staffId}")
    @Operation(summary = "Deactivate a staff account.")
    public ResponseEntity<Void> deactivateStaff(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID staffId
    ) {
        staffService.deactivateStaff(principal.id(), staffId);
        return ResponseEntity.noContent().build();
    }
}
