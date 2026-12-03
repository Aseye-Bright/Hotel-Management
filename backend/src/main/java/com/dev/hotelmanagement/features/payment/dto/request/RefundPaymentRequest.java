package com.dev.hotelmanagement.features.payment.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RefundPaymentRequest(

        @NotBlank(message = "The refund's MoMo reference is required")
        @Size(max = 100, message = "Reference must be at most 100 characters")
        String reference
) {
}
