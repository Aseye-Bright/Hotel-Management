package com.dev.hotelmanagement.features.reservation.model;

import com.dev.hotelmanagement.features.guest.model.Guest;
import com.dev.hotelmanagement.features.reservation.enums.ReservationSource;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.room.model.Room;
import com.dev.hotelmanagement.features.shared.model.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "reservations")
public class Reservation extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "guest_id", nullable = false)
    private Guest guest;

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "room_id", nullable = false)
    private Room room;

    // The guest stays the nights from checkInDate up to (not including) checkOutDate
    @Column(nullable = false)
    private LocalDate checkInDate;

    @Column(nullable = false)
    private LocalDate checkOutDate;

    @Column(nullable = false)
    private int numberOfGuests;

    @Enumerated(EnumType.STRING)
    @ColumnDefault("'CONFIRMED'")
    @Column(nullable = false)
    private ReservationStatus status = ReservationStatus.CONFIRMED;

    // Snapshot of the room's rate at booking time, so later price edits do not change this booking
    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerNight;

    private String notes;

    // When the guest actually arrived and left (the booked dates stay in checkInDate and checkOutDate)
    private Instant checkedInAt;
    private Instant checkedOutAt;

    // Online bookings: where the booking came from, the reference the guest puts on the MoMo payment, how long the
    // dates are held while the deposit is awaited, and the deposit asked (bookingCode, holdExpiresAt and
    // depositRequired stay null for bookings made by staff)
    @Enumerated(EnumType.STRING)
    @ColumnDefault("'STAFF'")
    @Column(nullable = false)
    private ReservationSource source = ReservationSource.STAFF;

    @Column(unique = true)
    private String bookingCode;

    private Instant holdExpiresAt;

    @Column(precision = 12, scale = 2)
    private BigDecimal depositRequired;

}
