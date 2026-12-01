package com.dev.hotelmanagement.features.room.specification;

import com.dev.hotelmanagement.features.room.filters.RoomFilter;
import com.dev.hotelmanagement.features.room.model.Room;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;

public class RoomSpecification {

    public static Specification<Room> withFilter(RoomFilter filter) {

        // 1. Base rule: soft-deleted rooms are never returned
        Specification<Room> spec = (root, query, cb) -> cb.isNull(root.get("deletedAt"));

        if (filter == null) {
            return spec;
        }

        // 2. Type
        if (filter.getType() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("type"), filter.getType()));
        }

        // 3. Status
        if (filter.getStatus() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("status"), filter.getStatus()));
        }

        // 4. Minimum price per night
        if (filter.getMinPrice() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.greaterThanOrEqualTo(root.<BigDecimal>get("pricePerNight"), filter.getMinPrice()));
        }

        // 5. Maximum price per night
        if (filter.getMaxPrice() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.lessThanOrEqualTo(root.<BigDecimal>get("pricePerNight"), filter.getMaxPrice()));
        }

        // 6. Minimum capacity (rooms that fit at least this many guests)
        if (filter.getMinCapacity() != null) {
            spec = spec.and((root, query, cb) ->
                    cb.greaterThanOrEqualTo(root.<Integer>get("capacity"), filter.getMinCapacity()));
        }

        // 7. Room number search
        if (filter.getRoomNumber() != null && !filter.getRoomNumber().trim().isEmpty()) {
            String searchNumber = "%" + filter.getRoomNumber().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("roomNumber")), searchNumber));
        }

        // 8. Description search
        if (filter.getDescription() != null && !filter.getDescription().trim().isEmpty()) {
            String searchDescription = "%" + filter.getDescription().trim().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("description")), searchDescription));
        }

        return spec;
    }
}