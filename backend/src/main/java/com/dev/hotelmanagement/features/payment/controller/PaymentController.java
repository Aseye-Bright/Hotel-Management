package com.dev.hotelmanagement.features.payment.controller;

import com.dev.hotelmanagement.features.payment.dto.request.RefundPaymentRequest;
import com.dev.hotelmanagement.features.payment.dto.request.RejectPaymentRequest;
import com.dev.hotelmanagement.features.payment.dto.response.PaymentResponse;
import com.dev.hotelmanagement.features.payment.filters.PaymentFilter;
import com.dev.hotelmanagement.features.payment.service.PaymentService;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springdoc.core.annotations.ParameterObject;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/payments")
@Tag(name = "Payments", description = "Staff review of MoMo deposits and refunds")
public class PaymentController {

    private final PaymentService paymentService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Search payments by status (e.g. SUBMITTED or REFUND_DUE), reservation, booking code or transaction id.")
    public ResponseEntity<ApiResponse<PageResponse<PaymentResponse>>> getAllPayments(
            @ParameterObject @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
            @ParameterObject PaymentFilter filter
    ) {
        PageResponse<PaymentResponse> response = paymentService.getAllPayments(filter, pageable);
        return ResponseEntity.ok(ApiResponse.success("Payment list", response));
    }

    @GetMapping("/{paymentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Get a payment by id.")
    public ResponseEntity<ApiResponse<PaymentResponse>> getPayment(@PathVariable UUID paymentId) {
        PaymentResponse response = paymentService.getPayment(paymentId);
        return ResponseEntity.ok(ApiResponse.success("Payment details", response));
    }

    @PatchMapping("/{paymentId}/confirm")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Confirm a submitted payment (after checking the MoMo app); the reservation becomes CONFIRMED.")
    public ResponseEntity<ApiResponse<PaymentResponse>> confirmPayment(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID paymentId
    ) {
        PaymentResponse response = paymentService.confirmPayment(principal.id(), paymentId);
        return ResponseEntity.ok(ApiResponse.success("Payment confirmed", response));
    }

    @PatchMapping("/{paymentId}/reject")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Reject a submitted payment with a reason; the guest gets a fresh hold to try again.")
    public ResponseEntity<ApiResponse<PaymentResponse>> rejectPayment(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID paymentId,
            @Valid @RequestBody RejectPaymentRequest request
    ) {
        PaymentResponse response = paymentService.rejectPayment(principal.id(), paymentId, request);
        return ResponseEntity.ok(ApiResponse.success("Payment rejected", response));
    }

    @PatchMapping("/{paymentId}/refunded")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Mark a REFUND_DUE payment as refunded, with the MoMo reference of the refund.")
    public ResponseEntity<ApiResponse<PaymentResponse>> markRefunded(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID paymentId,
            @Valid @RequestBody RefundPaymentRequest request
    ) {
        PaymentResponse response = paymentService.markRefunded(principal.id(), paymentId, request);
        return ResponseEntity.ok(ApiResponse.success("Refund recorded", response));
    }
}
