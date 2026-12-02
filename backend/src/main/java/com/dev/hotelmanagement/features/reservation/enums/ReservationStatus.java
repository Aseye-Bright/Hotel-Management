package com.dev.hotelmanagement.features.reservation.enums;

import java.util.List;

public enum ReservationStatus {
    CONFIRMED,
    CHECKED_IN,
    CHECKED_OUT,
    CANCELLED;

    // Statuses that hold a room for their dates (they block overlaps and deletes)
    public static final List<ReservationStatus> ACTIVE = List.of(CONFIRMED, CHECKED_IN);
}
