package com.dev.hotelmanagement.features.portal.controller;

import com.dev.hotelmanagement.features.payment.dto.request.SubmitPaymentRequest;
import com.dev.hotelmanagement.features.payment.dto.response.PaymentResponse;
import com.dev.hotelmanagement.features.payment.service.PaymentService;
import com.dev.hotelmanagement.features.portal.dto.response.CancellationResponse;
import com.dev.hotelmanagement.features.portal.service.PortalCancellationService;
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

import java.util.List;
import java.util.UUID;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/portal/reservations/{reservationId}")
@Tag(name = "Guest portal", description = "Guest-facing endpoints: sign up, profile, booking")
public class PortalPaymentController {

    private final PaymentService paymentService;
    private final PortalCancellationService portalCancellationService;

    @PostMapping("/payments")
    @PreAuthorize("hasRole('GUEST')")
    @Operation(summary = "Tell the hotel you sent the MoMo deposit: submit the transaction id and the sender number.")
    public ResponseEntity<ApiResponse<PaymentResponse>> submitPayment(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID reservationId,
            @Valid @RequestBody SubmitPaymentRequest request
    ) {
        PaymentResponse response = paymentService.submitPayment(principal.id(), reservationId, request);
        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(ApiResponse.success("Payment submitted, the hotel will check it shortly", response));
    }

    @GetMapping("/payments")
    @PreAuthorize("hasRole('GUEST')")
    @Operation(summary = "List the payments I submitted for this reservation (with the reason when one was rejected).")
    public ResponseEntity<ApiResponse<List<PaymentResponse>>> getMyPayments(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID reservationId
    ) {
        List<PaymentResponse> response = paymentService.getMyPayments(principal.id(), reservationId);
        return ResponseEntity.ok(ApiResponse.success("My payments", response));
    }

    @PatchMapping("/cancel")
    @PreAuthorize("hasRole('GUEST')")
    @Operation(summary = "Cancel my reservation. The deposit is refunded when it is cancelled early enough, otherwise it is kept.")
    public ResponseEntity<ApiResponse<CancellationResponse>> cancelReservation(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID reservationId
    ) {
        CancellationResponse response = portalCancellationService.cancelMyReservation(principal.id(), reservationId);
        return ResponseEntity.ok(ApiResponse.success("Reservation cancelled", response));
    }
}
