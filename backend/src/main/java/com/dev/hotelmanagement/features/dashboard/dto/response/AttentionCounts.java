package com.dev.hotelmanagement.features.dashboard.dto.response;

// Each count opens a list that already exists:
// paymentsToReview   -> GET /payments?status=SUBMITTED
// refundsDue         -> GET /payments?status=REFUND_DUE
// unpaidInvoices     -> GET /invoices?status=UNPAID
// pendingOnlineBookings -> GET /reservations?status=PENDING_PAYMENT
// overdueDepartures  -> GET /reservations?status=CHECKED_IN (departure date before today)
// noShows            -> GET /reservations?status=CONFIRMED (arrival date before today)
public record AttentionCounts(
        long paymentsToReview,
        long refundsDue,
        long unpaidInvoices,
        long pendingOnlineBookings,
        long overdueDepartures,
        long noShows
) {
}
