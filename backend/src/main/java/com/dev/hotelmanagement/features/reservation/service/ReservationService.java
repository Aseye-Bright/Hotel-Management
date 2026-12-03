package com.dev.hotelmanagement.features.reservation.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.billing.service.InvoiceService;
import com.dev.hotelmanagement.features.guest.model.Guest;
import com.dev.hotelmanagement.features.guest.repo.GuestRepo;
import com.dev.hotelmanagement.features.payment.service.PaymentService;
import com.dev.hotelmanagement.features.reservation.dto.request.CreateReservationRequest;
import com.dev.hotelmanagement.features.reservation.dto.response.ReservationResponse;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.filters.ReservationFilter;
import com.dev.hotelmanagement.features.reservation.mapper.ReservationMapper;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.reservation.repo.ReservationRepo;
import com.dev.hotelmanagement.features.room.dto.response.RoomResponse;
import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import com.dev.hotelmanagement.features.room.mapper.RoomMapper;
import com.dev.hotelmanagement.features.room.model.Room;
import com.dev.hotelmanagement.features.room.repo.RoomRepo;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.exceptions.custom.AlreadyExistException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.NotFoundException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import com.dev.hotelmanagement.features.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.time.LocalDate;
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;
import static com.dev.hotelmanagement.features.reservation.specification.ReservationSpecification.withFilter;

@Service
@Transactional
@RequiredArgsConstructor
public class ReservationService {

    private final ReservationRepo reservationRepo;
    private final PaymentService paymentService;
    private final ReservationMapper reservationMapper;
    private final GuestRepo guestRepo;
    private final RoomRepo roomRepo;
    private final RoomMapper roomMapper;
    private final InvoiceService invoiceService;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    public ReservationResponse createReservation(UUID staffId, CreateReservationRequest request) {
        User actor = authHelper.getUser(staffId);
        validateStay(request.checkInDate(), request.checkOutDate());

        if (request.checkInDate().isBefore(LocalDate.now())) {
            throw new ValidationException("Check-in date cannot be in the past");
        }

        // Lock order is always guest, then room, so two bookings can never deadlock each other
        Guest guest = guestRepo.findByIdForUpdate(request.guestId())
                .orElseThrow(() -> new NotFoundException("Guest not found"));
        Room room = roomRepo.findByIdForUpdate(request.roomId())
                .orElseThrow(() -> new NotFoundException("Room not found"));

        if (request.numberOfGuests() > room.getCapacity()) {
            throw new ValidationException("Room " + room.getRoomNumber()
                    + " fits at most " + room.getCapacity() + " guests");
        }

        // The room row is locked, so a parallel booking for this room waits here and then sees this one
        long overlapping = reservationRepo.countOverlapping(room.getId(), ReservationStatus.ACTIVE,
                request.checkInDate(), request.checkOutDate());
        if (overlapping > 0) {
            throw new AlreadyExistException("Room " + room.getRoomNumber()
                    + " is already booked for some of these dates");
        }

        Reservation reservation = new Reservation();
        reservation.setGuest(guest);
        reservation.setRoom(room);
        reservation.setCheckInDate(request.checkInDate());
        reservation.setCheckOutDate(request.checkOutDate());
        reservation.setNumberOfGuests(request.numberOfGuests());
        reservation.setPricePerNight(room.getPricePerNight());
        reservation.setNotes(clean(request.notes()));
        Reservation saved = reservationRepo.save(reservation);

        eventPublisher.publishEvent(AuditRequest.log(actor, RESERVATION_CREATED,
                "Staff created a reservation", auditDetails(saved)));

        return reservationMapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public PageResponse<ReservationResponse> getAllReservations(ReservationFilter filter, Pageable pageable) {
        Page<ReservationResponse> reservations = reservationRepo.findAll(withFilter(filter), pageable)
                .map(reservationMapper::toDto);
        return PageResponse.from(reservations);
    }

    @Transactional(readOnly = true)
    public ReservationResponse getReservation(UUID reservationId) {
        Reservation reservation = reservationRepo.findDetailedById(reservationId)
                .orElseThrow(() -> new NotFoundException("Reservation not found"));
        return reservationMapper.toDto(reservation);
    }

    @Transactional(readOnly = true)
    public PageResponse<RoomResponse> getAvailableRooms(
            LocalDate checkIn, LocalDate checkOut, Integer minCapacity, Pageable pageable) {
        validateStay(checkIn, checkOut);

        int capacity = minCapacity == null ? 1 : Math.max(minCapacity, 1);
        Page<RoomResponse> rooms = reservationRepo
                .findAvailableRooms(checkIn, checkOut, capacity, ReservationStatus.ACTIVE, pageable)
                .map(roomMapper::toDto);
        return PageResponse.from(rooms);
    }

    public ReservationResponse cancelReservation(UUID staffId, UUID reservationId) {
        User actor = authHelper.getUser(staffId);
        Reservation reservation = reservationRepo.findByIdForUpdate(reservationId)
                .orElseThrow(() -> new NotFoundException("Reservation not found"));

        if (reservation.getStatus() != ReservationStatus.CONFIRMED
                && reservation.getStatus() != ReservationStatus.PENDING_PAYMENT) {
            throw new ValidationException("Only a pending or confirmed reservation can be cancelled");
        }

        // Cancelled by the hotel: a confirmed deposit is always refunded
        paymentService.settleOnCancellation(reservation, true);
        reservation.setStatus(ReservationStatus.CANCELLED);
        reservation.setHoldExpiresAt(null);

        eventPublisher.publishEvent(AuditRequest.log(actor, RESERVATION_CANCELLED,
                "Staff cancelled a reservation", auditDetails(reservation)));

        return reservationMapper.toDto(reservation);
    }

    public ReservationResponse checkIn(UUID staffId, UUID reservationId) {
        User actor = authHelper.getUser(staffId);
        Reservation reservation = findForUpdate(reservationId);

        if (reservation.getStatus() != ReservationStatus.CONFIRMED) {
            throw new ValidationException("Only a confirmed reservation can be checked in");
        }

        LocalDate today = LocalDate.now();
        if (today.isBefore(reservation.getCheckInDate())) {
            throw new ValidationException("Too early: check-in opens on " + reservation.getCheckInDate());
        }
        if (!today.isBefore(reservation.getCheckOutDate())) {
            throw new ValidationException("The stay for this reservation has already ended, cancel it instead");
        }

        // Lock order is reservation, then room
        Room room = roomRepo.findByIdForUpdate(reservation.getRoom().getId())
                .orElseThrow(() -> new NotFoundException("Room not found"));

        if (room.getStatus() != RoomStatus.AVAILABLE) {
            throw new ValidationException("Room " + room.getRoomNumber() + " is " + room.getStatus()
                    + ", it must be AVAILABLE to check in");
        }

        reservation.setStatus(ReservationStatus.CHECKED_IN);
        reservation.setCheckedInAt(Instant.now());
        room.setStatus(RoomStatus.OCCUPIED);

        eventPublisher.publishEvent(AuditRequest.log(actor, RESERVATION_CHECKED_IN,
                "Staff checked a guest in", auditDetails(reservation)));

        return reservationMapper.toDto(reservation);
    }

    public ReservationResponse checkOut(UUID staffId, UUID reservationId) {
        User actor = authHelper.getUser(staffId);
        Reservation reservation = findForUpdate(reservationId);

        if (reservation.getStatus() != ReservationStatus.CHECKED_IN) {
            throw new ValidationException("Only a checked-in reservation can be checked out");
        }

        Room room = roomRepo.findByIdForUpdate(reservation.getRoom().getId())
                .orElseThrow(() -> new NotFoundException("Room not found"));

        reservation.setStatus(ReservationStatus.CHECKED_OUT);
        reservation.setCheckedOutAt(Instant.now());
        room.setStatus(RoomStatus.CLEANING);

        // Bill the stay in the same transaction, so a checked-out reservation always has an invoice
        invoiceService.createInvoice(actor, reservation);

        eventPublisher.publishEvent(AuditRequest.log(actor, RESERVATION_CHECKED_OUT,
                "Staff checked a guest out", auditDetails(reservation)));

        return reservationMapper.toDto(reservation);
    }

    // Helpers...

    private Reservation findForUpdate(UUID reservationId) {
        return reservationRepo.findByIdForUpdate(reservationId)
                .orElseThrow(() -> new NotFoundException("Reservation not found"));
    }

    private static void validateStay(LocalDate checkIn, LocalDate checkOut) {
        if (!checkOut.isAfter(checkIn)) {
            throw new ValidationException("Check-out date must be after the check-in date");
        }
    }

    private static Map<String, Object> auditDetails(Reservation reservation) {
        return Map.of(
                "guest", reservation.getGuest().getFirstName() + " " + reservation.getGuest().getLastName(),
                "room number", reservation.getRoom().getRoomNumber(),
                "check in", reservation.getCheckInDate().toString(),
                "check out", reservation.getCheckOutDate().toString());
    }

    private static String clean(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
