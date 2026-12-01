package com.dev.hotelmanagement.features.guest.specification;

import com.dev.hotelmanagement.features.guest.filters.GuestFilter;
import com.dev.hotelmanagement.features.guest.model.Guest;
import org.springframework.data.jpa.domain.Specification;

public class GuestSpecification {

    public static Specification<Guest> withFilter(GuestFilter filter) {

        // 1. Base rule: soft-deleted guests are never returned
        Specification<Guest> spec = (root, query, cb) -> cb.isNull(root.get("deletedAt"));

        if (filter == null) {
            return spec;
        }

        // 2. Name search (first name, last name or "first last")
        if (filter.getName() != null && !filter.getName().trim().isEmpty()) {
            String searchName = "%" + filter.getName().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(cb.concat(cb.concat(root.<String>get("firstName"), " "),
                            root.<String>get("lastName"))), searchName));
        }

        // 3. Phone search
        if (filter.getPhone() != null && !filter.getPhone().trim().isEmpty()) {
            String searchPhone = "%" + filter.getPhone().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("phone")), searchPhone));
        }

        // 4. Email search
        if (filter.getEmail() != null && !filter.getEmail().trim().isEmpty()) {
            String searchEmail = "%" + filter.getEmail().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("email")), searchEmail));
        }

        // 5. ID number search
        if (filter.getIdNumber() != null && !filter.getIdNumber().trim().isEmpty()) {
            String searchIdNumber = "%" + filter.getIdNumber().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("idNumber")), searchIdNumber));
        }

        return spec;
    }
}
