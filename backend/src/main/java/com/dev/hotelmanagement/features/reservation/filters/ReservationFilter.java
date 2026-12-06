package com.dev.hotelmanagement.features.reservation.filters;

import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;
import java.util.UUID;

@Getter
@Setter
@Builder
public class ReservationFilter {

    private UUID guestId;
    private String guestName;
    private UUID roomId;
    private ReservationStatus status;
    private LocalDate fromDate;
    private LocalDate toDate;

    // Written by hand (instead of @AllArgsConstructor) so the date parameters can carry
    // @DateTimeFormat: without it Spring parses ?fromDate=2026-12-05 with the locale's short format and fails
    public ReservationFilter(
            UUID guestId,
            String guestName,
            UUID roomId,
            ReservationStatus status,
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate fromDate,
            @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate toDate
    ) {
        this.guestId = guestId;
        this.guestName = guestName;
        this.roomId = roomId;
        this.status = status;
        this.fromDate = fromDate;
        this.toDate = toDate;
    }
}
