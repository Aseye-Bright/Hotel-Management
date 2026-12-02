package com.dev.hotelmanagement.features.room.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.repo.ReservationRepo;
import com.dev.hotelmanagement.features.room.dto.request.ChangeRoomStatusRequest;
import com.dev.hotelmanagement.features.room.dto.request.CreateRoomRequest;
import com.dev.hotelmanagement.features.room.filters.RoomFilter;
import com.dev.hotelmanagement.features.room.dto.request.UpdateRoomRequest;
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
import java.util.Locale;
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;
import static com.dev.hotelmanagement.features.room.specification.RoomSpecification.withFilter;

@Service
@Transactional
@RequiredArgsConstructor
public class RoomService {

    private final RoomRepo roomRepo;
    private final RoomMapper roomMapper;
    private final ReservationRepo reservationRepo;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    public RoomResponse createRoom(UUID staffId, CreateRoomRequest request) {
        User actor = authHelper.getUser(staffId);
        String roomNumber = normalize(request.roomNumber());

        if (roomRepo.existsByRoomNumberAndDeletedAtIsNull(roomNumber)) {
            throw new AlreadyExistException("Room " + roomNumber + " already exists");
        }

        Room room = new Room();
        room.setRoomNumber(roomNumber);
        room.setType(request.type());
        room.setPricePerNight(request.pricePerNight());
        room.setCapacity(request.capacity());
        room.setDescription(clean(request.description()));
        Room saved = roomRepo.save(room);

        eventPublisher.publishEvent(AuditRequest.log(actor, ROOM_CREATED,
                "Staff created a room",
                Map.of("room number", saved.getRoomNumber(), "type", saved.getType().name())));

        return roomMapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public PageResponse<RoomResponse> getAllRooms(RoomFilter filter, Pageable pageable) {
        Page<RoomResponse> rooms = roomRepo.findAll(withFilter(filter), pageable)
                .map(roomMapper::toDto);
        return PageResponse.from(rooms);
    }

    @Transactional(readOnly = true)
    public RoomResponse getRoom(UUID roomId) {
        Room room = roomRepo.findByIdAndDeletedAtIsNull(roomId)
                .orElseThrow(() -> new NotFoundException("Room not found"));
        return roomMapper.toDto(room);
    }

    public RoomResponse updateRoom(UUID staffId, UUID roomId, UpdateRoomRequest request) {
        User actor = authHelper.getUser(staffId);
        Room room = findForUpdate(roomId);
        String roomNumber = normalize(request.roomNumber());

        if (roomRepo.existsByRoomNumberAndDeletedAtIsNullAndIdNot(roomNumber, room.getId())) {
            throw new AlreadyExistException("Room " + roomNumber + " already exists");
        }

        room.setRoomNumber(roomNumber);
        room.setType(request.type());
        room.setPricePerNight(request.pricePerNight());
        room.setCapacity(request.capacity());
        room.setDescription(clean(request.description()));

        eventPublisher.publishEvent(AuditRequest.log(actor, ROOM_UPDATED,
                "Staff updated a room",
                Map.of("room number", room.getRoomNumber(),
                        "price per night", room.getPricePerNight().toPlainString())));

        return roomMapper.toDto(room);
    }

    public RoomResponse changeStatus(UUID staffId, UUID roomId, ChangeRoomStatusRequest request) {
        User actor = authHelper.getUser(staffId);
        Room room = findForUpdate(roomId);
        RoomStatus oldStatus = room.getStatus();
        RoomStatus newStatus = request.status();

        if (newStatus == RoomStatus.OCCUPIED) {
            throw new ValidationException("A room becomes OCCUPIED only through check-in");
        }
        if (oldStatus == RoomStatus.OCCUPIED) {
            throw new ValidationException("This room is occupied, check the guest out first");
        }
        if (oldStatus == newStatus) {
            throw new ValidationException("Room already has this status");
        }

        room.setStatus(newStatus);

        eventPublisher.publishEvent(AuditRequest.log(actor, ROOM_STATUS_CHANGED,
                "Staff changed a room's status",
                Map.of("room number", room.getRoomNumber(),
                        "from", oldStatus.name(), "to", newStatus.name())));

        return roomMapper.toDto(room);
    }

    public void deleteRoom(UUID staffId, UUID roomId) {
        User actor = authHelper.getUser(staffId);
        Room room = findForUpdate(roomId);

        if (room.getStatus() == RoomStatus.OCCUPIED) {
            throw new ValidationException("An occupied room cannot be deleted");
        }

        if (reservationRepo.existsByRoomIdAndStatusIn(room.getId(), ReservationStatus.ACTIVE)) {
            throw new ValidationException("This room has active or upcoming reservations, cancel them first");
        }

        room.setDeletedAt(Instant.now());

        eventPublisher.publishEvent(AuditRequest.log(actor, ROOM_DELETED,
                "Staff deleted a room",
                Map.of("room number", room.getRoomNumber())));
    }

    // Helpers...

    private Room findForUpdate(UUID roomId) {
        return roomRepo.findByIdForUpdate(roomId)
                .orElseThrow(() -> new NotFoundException("Room not found"));
    }

    private static String normalize(String roomNumber) {
        return roomNumber.trim().toUpperCase(Locale.ROOT);
    }

    private static String clean(String value) {
        return value == null || value.isBlank() ? null : value.trim();
    }
}