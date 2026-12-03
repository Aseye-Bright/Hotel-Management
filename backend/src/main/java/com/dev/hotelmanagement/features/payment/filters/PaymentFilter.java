package com.dev.hotelmanagement.features.payment.filters;

import com.dev.hotelmanagement.features.payment.enums.PaymentStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class PaymentFilter {

    private PaymentStatus status;
    private UUID reservationId;
    private String bookingCode;
    private String transactionId;
}
