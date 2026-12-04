package com.dev.hotelmanagement.features.dashboard.constants;

import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;

import java.util.List;

public final class DashboardConstants {

    private DashboardConstants() {}

    public static final int DEFAULT_RANGE_DAYS = 30;
    public static final int MAX_RANGE_DAYS = 366;

    // Longest arrivals/departures list on the today view
    public static final int MAX_LIST_SIZE = 50;

    // The stays that count as occupied nights and revenue: booked, in the house, or already left
    public static final List<ReservationStatus> REVENUE_STATUSES = List.of(
            ReservationStatus.CONFIRMED, ReservationStatus.CHECKED_IN, ReservationStatus.CHECKED_OUT);
}
