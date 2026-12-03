package com.dev.hotelmanagement.features.payment.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;

public record SubmitPaymentRequest(

        @NotBlank(message = "Transaction ID is required")
        @Pattern(regexp = "^[A-Za-z0-9\\-]{6,40}$", message = "Transaction ID must be 6 to 40 letters, digits or dashes")
        String transactionId,

        @NotBlank(message = "Sender number is required")
        @Pattern(regexp = "^[+0-9()\\-\\s]{7,20}$", message = "Sender number must be 7 to 20 characters: digits, spaces, +, - or ()")
        String senderNumber
) {
}
