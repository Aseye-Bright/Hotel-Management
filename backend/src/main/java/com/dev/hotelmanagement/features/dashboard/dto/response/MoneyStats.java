package com.dev.hotelmanagement.features.dashboard.dto.response;

import java.math.BigDecimal;

// invoiced and paid cover invoices created in the period. outstanding, depositsHeld and refundsDue
// are how things stand right now
public record MoneyStats(
        BigDecimal invoiced,
        BigDecimal paid,
        BigDecimal outstanding,
        BigDecimal depositsHeld,
        BigDecimal refundsDue
) {
}
