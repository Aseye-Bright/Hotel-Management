package com.dev.hotelmanagement.features.payment.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record RejectPaymentRequest(

        @NotBlank(message = "A reason is required")
        @Size(max = 255, message = "Reason must be at most 255 characters")
        String reason
) {
}
