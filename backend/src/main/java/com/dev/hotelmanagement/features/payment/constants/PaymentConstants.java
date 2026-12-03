package com.dev.hotelmanagement.features.payment.constants;

public final class PaymentConstants {

    private PaymentConstants() {}

    // After this many rejected payments on one booking, the guest has to contact the hotel
    public static final int MAX_REJECTED_PAYMENTS = 3;
}
