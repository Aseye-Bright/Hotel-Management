package com.dev.hotelmanagement.features.portal.constants;

public final class PortalConstants {

    private PortalConstants() {}

    public static final int MAX_ONLINE_NIGHTS = 30;

    // Unpaid online bookings one guest may hold at the same time
    public static final int MAX_PENDING_BOOKINGS = 3;

    // No 0/O or 1/I, so the code is easy to read out and to type
    public static final String BOOKING_CODE_PREFIX = "HM-";
    public static final String BOOKING_CODE_ALPHABET = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
    public static final int BOOKING_CODE_LENGTH = 6;
}
