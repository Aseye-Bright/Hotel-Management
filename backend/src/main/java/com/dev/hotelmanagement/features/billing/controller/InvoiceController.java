package com.dev.hotelmanagement.features.billing.controller;

import com.dev.hotelmanagement.features.billing.dto.request.PayInvoiceRequest;
import com.dev.hotelmanagement.features.billing.dto.response.InvoiceResponse;
import com.dev.hotelmanagement.features.billing.filters.InvoiceFilter;
import com.dev.hotelmanagement.features.billing.service.InvoiceService;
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
@RequestMapping("/api/v1/invoices")
@Tag(name = "Invoices", description = "Billing endpoints (invoices are created automatically at check-out)")
public class InvoiceController {

    private final InvoiceService invoiceService;

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Search invoices by status, invoice number, guest name or reservation.")
    public ResponseEntity<ApiResponse<PageResponse<InvoiceResponse>>> getAllInvoices(
            @ParameterObject @PageableDefault(sort = "createdAt", direction = Sort.Direction.DESC) Pageable pageable,
            @ParameterObject InvoiceFilter filter
    ) {
        PageResponse<InvoiceResponse> response = invoiceService.getAllInvoices(filter, pageable);
        return ResponseEntity.ok(ApiResponse.success("Invoice list", response));
    }

    @GetMapping("/{invoiceId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Get an invoice by id.")
    public ResponseEntity<ApiResponse<InvoiceResponse>> getInvoice(@PathVariable UUID invoiceId) {
        InvoiceResponse response = invoiceService.getInvoice(invoiceId);
        return ResponseEntity.ok(ApiResponse.success("Invoice details", response));
    }

    @PatchMapping("/{invoiceId}/pay")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Mark an unpaid invoice as paid in full, with the payment method.")
    public ResponseEntity<ApiResponse<InvoiceResponse>> payInvoice(
            @AuthenticationPrincipal UserPrincipal principal,
            @PathVariable UUID invoiceId,
            @Valid @RequestBody PayInvoiceRequest request
    ) {
        InvoiceResponse response = invoiceService.payInvoice(principal.id(), invoiceId, request);
        return ResponseEntity.ok(ApiResponse.success("Invoice paid", response));
    }
}
