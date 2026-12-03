package com.dev.hotelmanagement.features.portal.specification;

import com.dev.hotelmanagement.features.portal.filters.PublicRoomFilter;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import com.dev.hotelmanagement.features.room.model.Room;
import jakarta.persistence.criteria.Root;
import jakarta.persistence.criteria.Subquery;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.time.LocalDate;

public class PublicRoomSpecification {

    public static Specification<Room> withFilter(PublicRoomFilter filter) {

        // 1. Base rule: only rooms that are on sale (not deleted, not under maintenance)
        Specification<Room> spec = (root, query, cb) -> cb.and(
                cb.isNull(root.get("deletedAt")),
                cb.notEqual(root.get("status"), RoomStatus.MAINTENANCE));

        if (filter == null) {
            return spec;
        }

        // 2. Type
        if (filter.getType() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("type"), filter.getType()));
        }

        // 3. Minimum price per night
        if (filter.getMinPrice() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.greaterThanOrEqualTo(root.<BigDecimal>get("pricePerNight"), filter.getMinPrice()));
        }

        // 4. Maximum price per night
        if (filter.getMaxPrice() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.lessThanOrEqualTo(root.<BigDecimal>get("pricePerNight"), filter.getMaxPrice()));
        }

        // 5. Number of guests (rooms that fit at least this many)
        if (filter.getGuests() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.greaterThanOrEqualTo(root.<Integer>get("capacity"), filter.getGuests()));
        }

        // 6. Free for the whole stay: no active reservation overlaps these dates
        if (filter.getCheckInDate() != null && filter.getCheckOutDate() != null) {
            spec = spec.and((root, query, cb) -> {
                Subquery<Long> overlapping = query.subquery(Long.class);
                Root<Reservation> reservation = overlapping.from(Reservation.class);
                overlapping.select(cb.literal(1L)).where(
                        cb.equal(reservation.get("room"), root),
                        reservation.get("status").in(ReservationStatus.ACTIVE),
                        cb.lessThan(reservation.<LocalDate>get("checkInDate"), filter.getCheckOutDate()),
                        cb.greaterThan(reservation.<LocalDate>get("checkOutDate"), filter.getCheckInDate()));
                return cb.not(cb.exists(overlapping));
            });
        }

        return spec;
    }
}
