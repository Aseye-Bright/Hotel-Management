package com.dev.hotelmanagement.features.billing.dto.response;

import com.dev.hotelmanagement.features.billing.enums.InvoiceStatus;
import com.dev.hotelmanagement.features.billing.enums.PaymentMethod;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.UUID;

public record InvoiceResponse(
        UUID id,
        String invoiceNumber,
        UUID reservationId,
        String guestName,
        String roomNumber,
        LocalDate checkInDate,
        LocalDate checkOutDate,
        int nights,
        BigDecimal pricePerNight,
        BigDecimal totalAmount,
        BigDecimal depositPaid,
        BigDecimal balanceDue,
        InvoiceStatus status,
        PaymentMethod paymentMethod,
        Instant paidAt,
        Instant createdAt,
        Instant updatedAt
) {
}
