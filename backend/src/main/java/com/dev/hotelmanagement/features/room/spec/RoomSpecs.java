package com.dev.hotelmanagement.features.room.spec;

import com.dev.hotelmanagement.features.room.dto.request.RoomFilterRequest;
import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import com.dev.hotelmanagement.features.room.enums.RoomType;
import com.dev.hotelmanagement.features.room.model.Room;
import org.springframework.data.jpa.domain.Specification;

import java.math.BigDecimal;
import java.util.Locale;

public final class RoomSpecs {

    private RoomSpecs() {}

    // A null spec is skipped by and(), so unused filters simply drop out
    public static Specification<Room> from(RoomFilterRequest filter) {
        return notDeleted()
                .and(hasType(filter.type()))
                .and(hasStatus(filter.status()))
                .and(priceAtLeast(filter.minPrice()))
                .and(priceAtMost(filter.maxPrice()))
                .and(capacityAtLeast(filter.minCapacity()))
                .and(contains("roomNumber", filter.roomNumber()))
                .and(contains("description", filter.description()));
    }

    private static Specification<Room> notDeleted() {
        return (root, query, cb) -> cb.isNull(root.get("deletedAt"));
    }

    private static Specification<Room> hasType(RoomType type) {
        if (type == null) return null;
        return (root, query, cb) -> cb.equal(root.get("type"), type);
    }

    private static Specification<Room> hasStatus(RoomStatus status) {
        if (status == null) return null;
        return (root, query, cb) -> cb.equal(root.get("status"), status);
    }

    private static Specification<Room> priceAtLeast(BigDecimal min) {
        if (min == null) return null;
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.<BigDecimal>get("pricePerNight"), min);
    }

    private static Specification<Room> priceAtMost(BigDecimal max) {
        if (max == null) return null;
        return (root, query, cb) -> cb.lessThanOrEqualTo(root.<BigDecimal>get("pricePerNight"), max);
    }

    private static Specification<Room> capacityAtLeast(Integer min) {
        if (min == null) return null;
        return (root, query, cb) -> cb.greaterThanOrEqualTo(root.<Integer>get("capacity"), min);
    }

    // Case-insensitive "contains"
    private static Specification<Room> contains(String field, String value) {
        if (value == null || value.isBlank()) return null;
        String pattern = "%" + escape(value.trim().toLowerCase(Locale.ROOT)) + "%";
        return (root, query, cb) -> cb.like(cb.lower(root.<String>get(field)), pattern, '\\');
    }

    private static String escape(String value) {
        return value.replace("\\", "\\\\").replace("%", "\\%").replace("_", "\\_");
    }
}