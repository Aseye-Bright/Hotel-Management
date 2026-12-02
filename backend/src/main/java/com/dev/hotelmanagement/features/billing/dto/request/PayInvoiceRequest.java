package com.dev.hotelmanagement.features.billing.dto.request;

import com.dev.hotelmanagement.features.billing.enums.PaymentMethod;
import jakarta.validation.constraints.NotNull;

public record PayInvoiceRequest(

        @NotNull(message = "Payment method is required")
        PaymentMethod paymentMethod
) {
}
