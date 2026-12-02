package com.dev.hotelmanagement.features.billing.filters;

import com.dev.hotelmanagement.features.billing.enums.InvoiceStatus;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

import java.util.UUID;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class InvoiceFilter {

    private InvoiceStatus status;
    private String invoiceNumber;
    private String guestName;
    private UUID reservationId;
}
