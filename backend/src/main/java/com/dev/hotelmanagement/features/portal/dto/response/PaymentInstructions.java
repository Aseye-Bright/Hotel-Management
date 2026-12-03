package com.dev.hotelmanagement.features.portal.dto.response;

import com.dev.hotelmanagement.features.settings.enums.MomoNetwork;

import java.math.BigDecimal;
import java.time.Instant;

// What the guest has to do to secure the booking: send amount to the number, with the reference in the note
public record PaymentInstructions(
        String momoNumber,
        String accountName,
        MomoNetwork network,
        BigDecimal amount,
        String reference,
        Instant payBefore
) {
}
