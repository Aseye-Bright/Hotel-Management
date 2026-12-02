package com.dev.hotelmanagement.features.billing.specification;

import com.dev.hotelmanagement.features.billing.filters.InvoiceFilter;
import com.dev.hotelmanagement.features.billing.model.Invoice;
import org.springframework.data.jpa.domain.Specification;

public class InvoiceSpecification {

    public static Specification<Invoice> withFilter(InvoiceFilter filter) {

        // 1. Base rule: invoices are never deleted, so match everything
        Specification<Invoice> spec = (root, query, cb) -> cb.conjunction();

        if (filter == null) {
            return spec;
        }

        // 2. Status
        if (filter.getStatus() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("status"), filter.getStatus()));
        }

        // 3. Invoice number search
        if (filter.getInvoiceNumber() != null && !filter.getInvoiceNumber().trim().isEmpty()) {
            String searchNumber = "%" + filter.getInvoiceNumber().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("invoiceNumber")), searchNumber));
        }

        // 4. Guest name search
        if (filter.getGuestName() != null && !filter.getGuestName().trim().isEmpty()) {
            String searchName = "%" + filter.getGuestName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("guestName")), searchName));
        }

        // 5. Reservation
        if (filter.getReservationId() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("reservation").get("id"), filter.getReservationId()));
        }

        return spec;
    }
}
