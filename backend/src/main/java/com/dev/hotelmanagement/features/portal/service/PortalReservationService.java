package com.dev.hotelmanagement.features.portal.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.guest.model.Guest;
import com.dev.hotelmanagement.features.guest.repo.GuestRepo;
import com.dev.hotelmanagement.features.portal.dto.request.CreateBookingRequest;
import com.dev.hotelmanagement.features.portal.dto.response.BookingResponse;
import com.dev.hotelmanagement.features.portal.dto.response.PaymentInstructions;
import com.dev.hotelmanagement.features.reservation.dto.response.ReservationResponse;
import com.dev.hotelmanagement.features.reservation.enums.ReservationSource;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.filters.ReservationFilter;
import com.dev.hotelmanagement.features.reservation.mapper.ReservationMapper;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.reservation.repo.ReservationRepo;
import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import com.dev.hotelmanagement.features.room.model.Room;
import com.dev.hotelmanagement.features.room.repo.RoomRepo;
import com.dev.hotelmanagement.features.settings.model.HotelSettings;
import com.dev.hotelmanagement.features.settings.service.SettingsService;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.exceptions.custom.AlreadyExistException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.NotFoundException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import com.dev.hotelmanagement.features.user.enums.Role;
import com.dev.hotelmanagement.features.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.security.SecureRandom;
import java.time.Instant;
import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;
import static com.dev.hotelmanagement.features.portal.constants.PortalConstants.*;
import static com.dev.hotelmanagement.features.reservation.specification.ReservationSpecification.withFilter;

@Service
@Transactional
@RequiredArgsConstructor
public class PortalReservationService {

    private static final SecureRandom RANDOM = new SecureRandom();

    private final ReservationRepo reservationRepo;
    private final ReservationMapper reservationMapper;
    private final GuestRepo guestRepo;
    private final RoomRepo roomRepo;
    private final SettingsService settingsService;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    public BookingResponse createBooking(UUID userId, CreateBookingRequest request) {
        User user = authHelper.getUser(userId);

        if (!user.isEmailVerified()) {
            throw new ValidationException("Verify your email before booking");
        }

        if (user.getRole() != Role.GUEST){
            throw new ValidationException("Only guests are allowed to make reservations");
        }

        Guest profile = guestRepo.findByUserIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> new ValidationException("Complete your profile before booking"));

        HotelSettings settings = settingsService.loadSettings();
        if (settings.getMomoNumber() == null || settings.getMomoNumber().isBlank()) {
            throw new ValidationException("Online booking is not available yet");
        }

        int nights = validateStay(request.checkInDate(), request.checkOutDate());

        // Lock order is guest, then room, the same as for staff bookings
        Guest guest = guestRepo.findByIdForUpdate(profile.getId())
                .orElseThrow(() -> new NotFoundException("Profile not found"));
        Room room = roomRepo.findByIdForUpdate(request.roomId())
                .orElseThrow(() -> new NotFoundException("Room not found"));

        if (room.getStatus() == RoomStatus.MAINTENANCE) {
            throw new ValidationException("This room is not available for booking");
        }
        if (request.numberOfGuests() > room.getCapacity()) {
            throw new ValidationException("This room fits at most " + room.getCapacity() + " guests");
        }

        long unpaid = reservationRepo.countByGuestIdAndStatus(guest.getId(), ReservationStatus.PENDING_PAYMENT);
        if (unpaid >= MAX_PENDING_BOOKINGS) {
            throw new ValidationException("You have " + unpaid + " unpaid bookings, pay or cancel one first");
        }

        long overlapping = reservationRepo.countOverlapping(room.getId(), ReservationStatus.ACTIVE,
                request.checkInDate(), request.checkOutDate());
        if (overlapping > 0) {
            throw new AlreadyExistException("This room is already booked for some of these dates");
        }

        BigDecimal total = room.getPricePerNight().multiply(BigDecimal.valueOf(nights));
        BigDecimal deposit = total.multiply(BigDecimal.valueOf(settings.getDepositPercent()))
                .divide(BigDecimal.valueOf(100), 2, RoundingMode.HALF_UP);

        Reservation reservation = new Reservation();
        reservation.setGuest(guest);
        reservation.setRoom(room);
        reservation.setCheckInDate(request.checkInDate());
        reservation.setCheckOutDate(request.checkOutDate());
        reservation.setNumberOfGuests(request.numberOfGuests());
        reservation.setPricePerNight(room.getPricePerNight());
        reservation.setNotes(clean(request.notes()));
        reservation.setStatus(ReservationStatus.PENDING_PAYMENT);
        reservation.setSource(ReservationSource.ONLINE);
        reservation.setBookingCode(generateBookingCode());
        reservation.setHoldExpiresAt(Instant.now().plus(settings.getHoldMinutes(), ChronoUnit.MINUTES));
        reservation.setDepositRequired(deposit);
        Reservation saved = reservationRepo.save(reservation);

        eventPublisher.publishEvent(AuditRequest.log(user, RESERVATION_CREATED,
                "Guest booked a room online",
                Map.of("guest", guest.getFirstName() + " " + guest.getLastName(),
                        "room number", room.getRoomNumber(),
                        "check in", saved.getCheckInDate().toString(),
                        "check out", saved.getCheckOutDate().toString(),
                        "booking code", saved.getBookingCode())));

        return toBookingResponse(saved, settings);
    }

    @Transactional(readOnly = true)
    public PageResponse<ReservationResponse> getMyReservations(
            UUID userId, ReservationStatus status, Pageable pageable) {

        Page<ReservationResponse> reservations = guestRepo.findByUserIdAndDeletedAtIsNull(userId)
                .map(guest -> reservationRepo
                        .findAll(withFilter(ReservationFilter.builder()
                                .guestId(guest.getId())
                                .status(status)
                                .build()), pageable)
                        .map(reservationMapper::toDto))
                .orElseGet(() -> Page.empty(pageable));

        return PageResponse.from(reservations);
    }

    // Another guest's reservation looks exactly like a missing one
    public BookingResponse getMyReservation(UUID userId, UUID reservationId) {
        Reservation reservation = reservationRepo.findDetailedById(reservationId)
                .filter(found -> userId.equals(found.getGuest().getUserId()))
                .orElseThrow(() -> new NotFoundException("Reservation not found"));

        return toBookingResponse(reservation, settingsService.loadSettings());
    }

    // Helpers...

    private BookingResponse toBookingResponse(Reservation reservation, HotelSettings settings) {
        PaymentInstructions payment = reservation.getStatus() != ReservationStatus.PENDING_PAYMENT ? null
                : new PaymentInstructions(
                settings.getMomoNumber(),
                settings.getMomoAccountName(),
                settings.getMomoNetwork(),
                reservation.getDepositRequired(),
                reservation.getBookingCode(),
                reservation.getHoldExpiresAt());

        return new BookingResponse(reservationMapper.toDto(reservation), payment);
    }

    // Returns the number of nights
    private static int validateStay(LocalDate checkIn, LocalDate checkOut) {
        if (!checkOut.isAfter(checkIn)) {
            throw new ValidationException("Check-out date must be after the check-in date");
        }
        if (checkIn.isBefore(LocalDate.now())) {
            throw new ValidationException("Check-in date cannot be in the past");
        }

        long nights = ChronoUnit.DAYS.between(checkIn, checkOut);
        if (nights > MAX_ONLINE_NIGHTS) {
            throw new ValidationException("Online bookings are limited to " + MAX_ONLINE_NIGHTS
                    + " nights, please contact the hotel for longer stays");
        }
        return (int) nights;
    }

    private String generateBookingCode() {
        String code;
        do {
            StringBuilder suffix = new StringBuilder();
            for (int i = 0; i < BOOKING_CODE_LENGTH; i++) {
                suffix.append(BOOKING_CODE_ALPHABET.charAt(RANDOM.nextInt(BOOKING_CODE_ALPHABET.length())));
            }
            code = BOOKING_CODE_PREFIX + suffix;
        } while (reservationRepo.existsByBookingCode(code));
        return code;
    }

    private static String clean(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}
