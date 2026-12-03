package com.dev.hotelmanagement.features.payment.dto.response;

import com.dev.hotelmanagement.features.payment.enums.PaymentStatus;

import java.math.BigDecimal;
import java.time.Instant;
import java.util.UUID;

public record PaymentResponse(
        UUID id,
        UUID reservationId,
        String bookingCode,
        String guestName,
        BigDecimal amount,
        String transactionId,
        String senderNumber,
        PaymentStatus status,
        String note,
        Instant decidedAt,
        Instant createdAt,
        Instant updatedAt
) {
}
