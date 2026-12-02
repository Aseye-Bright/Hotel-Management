package com.dev.hotelmanagement.features.guest.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.guest.dto.request.CreateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.request.UpdateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.response.GuestResponse;
import com.dev.hotelmanagement.features.guest.filters.GuestFilter;
import com.dev.hotelmanagement.features.guest.mapper.GuestMapper;
import com.dev.hotelmanagement.features.guest.model.Guest;
import com.dev.hotelmanagement.features.guest.repo.GuestRepo;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.repo.ReservationRepo;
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
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;
import static com.dev.hotelmanagement.features.guest.specification.GuestSpecification.withFilter;

@Service
@Transactional
@RequiredArgsConstructor
public class GuestService {

    private final GuestRepo guestRepo;
    private final GuestMapper guestMapper;
    private final ReservationRepo reservationRepo;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    public GuestResponse createGuest(UUID staffId, CreateGuestRequest request) {
        User actor = authHelper.getUser(staffId);
        Guest guest = guestMapper.toEntity(request);

        if (guestRepo.existsByIdTypeAndIdNumberAndDeletedAtIsNull(guest.getIdType(), guest.getIdNumber())) {
            throw new AlreadyExistException("A guest with this ID already exists");
        }

        Guest saved = guestRepo.save(guest);

        eventPublisher.publishEvent(AuditRequest.log(actor, GUEST_CREATED,
                "Staff created a guest",
                Map.of("guest", fullName(saved))));

        return guestMapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public PageResponse<GuestResponse> getAllGuests(GuestFilter filter, Pageable pageable) {
        Page<GuestResponse> guests = guestRepo.findAll(withFilter(filter), pageable)
                .map(guestMapper::toDto);
        return PageResponse.from(guests);
    }

    @Transactional(readOnly = true)
    public GuestResponse getGuest(UUID guestId) {
        Guest guest = guestRepo.findByIdAndDeletedAtIsNull(guestId)
                .orElseThrow(() -> new NotFoundException("Guest not found"));
        return guestMapper.toDto(guest);
    }

    public GuestResponse updateGuest(UUID staffId, UUID guestId, UpdateGuestRequest request) {
        User actor = authHelper.getUser(staffId);
        Guest guest = findForUpdate(guestId);
        guestMapper.updateEntity(request, guest);

        if (guestRepo.existsByIdTypeAndIdNumberAndDeletedAtIsNullAndIdNot(
                guest.getIdType(), guest.getIdNumber(), guest.getId())) {
            throw new AlreadyExistException("A guest with this ID already exists");
        }

        eventPublisher.publishEvent(AuditRequest.log(actor, GUEST_UPDATED,
                "Staff updated a guest",
                Map.of("guest", fullName(guest))));

        return guestMapper.toDto(guest);
    }

    public void deleteGuest(UUID staffId, UUID guestId) {
        User actor = authHelper.getUser(staffId);
        Guest guest = findForUpdate(guestId);

        if (reservationRepo.existsByGuestIdAndStatusIn(guest.getId(), ReservationStatus.ACTIVE)) {
            throw new ValidationException("This guest has active or upcoming reservations, cancel them first");
        }

        guest.setDeletedAt(Instant.now());

        eventPublisher.publishEvent(AuditRequest.log(actor, GUEST_DELETED,
                "Staff deleted a guest",
                Map.of("guest", fullName(guest))));
    }

    // Helpers...

    private Guest findForUpdate(UUID guestId) {
        return guestRepo.findByIdForUpdate(guestId)
                .orElseThrow(() -> new NotFoundException("Guest not found"));
    }

    private static String fullName(Guest guest) {
        return guest.getFirstName() + " " + guest.getLastName();
    }
}
