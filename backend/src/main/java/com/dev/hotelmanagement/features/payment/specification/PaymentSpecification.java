package com.dev.hotelmanagement.features.payment.specification;

import com.dev.hotelmanagement.features.payment.filters.PaymentFilter;
import com.dev.hotelmanagement.features.payment.model.Payment;
import org.springframework.data.jpa.domain.Specification;

public class PaymentSpecification {

    public static Specification<Payment> withFilter(PaymentFilter filter) {

        // 1. Base rule: payments are never deleted, so match everything
        Specification<Payment> spec = (root, query, cb) -> cb.conjunction();

        if (filter == null) {
            return spec;
        }

        // 2. Status
        if (filter.getStatus() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("status"), filter.getStatus()));
        }

        // 3. Reservation
        if (filter.getReservationId() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("reservation").get("id"), filter.getReservationId()));
        }

        // 4. Booking code search
        if (filter.getBookingCode() != null && !filter.getBookingCode().trim().isEmpty()) {
            String searchCode = "%" + filter.getBookingCode().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("reservation").<String>get("bookingCode")), searchCode));
        }

        // 5. Transaction id search
        if (filter.getTransactionId() != null && !filter.getTransactionId().trim().isEmpty()) {
            String searchTransaction = "%" + filter.getTransactionId().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("transactionId")), searchTransaction));
        }

        return spec;
    }
}
