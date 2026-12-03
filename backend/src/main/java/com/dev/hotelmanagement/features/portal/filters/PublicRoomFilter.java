package com.dev.hotelmanagement.features.portal.filters;

import com.dev.hotelmanagement.features.room.enums.RoomType;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;

import java.math.BigDecimal;
import java.time.LocalDate;

@Getter
@Setter
@Builder
public class PublicRoomFilter {

    private RoomType type;
    private BigDecimal minPrice;
    private BigDecimal maxPrice;
    private Integer guests;
    private LocalDate checkInDate;
    private LocalDate checkOutDate;

    // Written by hand (instead of @AllArgsConstructor) so the date parameters can carry @DateTimeFormat,
    // same reason as ReservationFilter
    public PublicRoomFilter(
            RoomType type,
            BigDecimal minPrice,
            BigDecimal maxPrice,
            Integer guests,
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkInDate,
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate checkOutDate
    ) {
        this.type = type;
        this.minPrice = minPrice;
        this.maxPrice = maxPrice;
        this.guests = guests;
        this.checkInDate = checkInDate;
        this.checkOutDate = checkOutDate;
    }
}
