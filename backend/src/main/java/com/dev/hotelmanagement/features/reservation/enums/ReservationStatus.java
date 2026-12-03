package com.dev.hotelmanagement.features.reservation.enums;

import java.util.List;

public enum ReservationStatus {
    PENDING_PAYMENT,
    CONFIRMED,
    CHECKED_IN,
    CHECKED_OUT,
    CANCELLED;

    // Statuses that hold a room for their dates (they block overlaps and deletes)
    public static final List<ReservationStatus> ACTIVE = List.of(PENDING_PAYMENT, CONFIRMED, CHECKED_IN);
}
