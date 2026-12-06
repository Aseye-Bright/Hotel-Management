package com.dev.hotelmanagement.features.reservation.specification;

import com.dev.hotelmanagement.features.reservation.filters.ReservationFilter;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import org.springframework.data.jpa.domain.Specification;

import java.time.LocalDate;
import java.util.Locale;

public class ReservationSpecification {

    public static Specification<Reservation> withFilter(ReservationFilter filter) {

        // 1. Base rule: reservations are never deleted (they end as CANCELLED or CHECKED_OUT), so match everything
        Specification<Reservation> spec = (root, query, cb) -> cb.conjunction();

        if (filter == null) {
            return spec;
        }

        // 2. Guest
        if (filter.getGuestId() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("guest").get("id"), filter.getGuestId()));
        }

        if (filter.getGuestName() != null && !filter.getGuestName().isBlank()) {
            String searchName = "%" + filter.getGuestName().trim().toLowerCase(Locale.ROOT) + "%";
            spec = spec.and((root, query, cb) -> {
                var guest = root.get("guest");
                var fullName = cb.concat(
                        cb.concat(cb.lower(guest.get("firstName")), " "),
                        cb.lower(guest.get("lastName"))
                );
                return cb.like(fullName, searchName);
            });
        }

        // 3. Room
        if (filter.getRoomId() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("room").get("id"), filter.getRoomId()));
        }

        // 4. Status
        if (filter.getStatus() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("status"), filter.getStatus()));
        }

        // 5. Stays that end on or after this date
        if (filter.getFromDate() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.greaterThanOrEqualTo(root.<LocalDate>get("checkOutDate"), filter.getFromDate()));
        }

        // 6. Stays that start on or before this date
        if (filter.getToDate() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.lessThanOrEqualTo(root.<LocalDate>get("checkInDate"), filter.getToDate()));
        }

        return spec;
    }
}
