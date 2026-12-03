package com.dev.hotelmanagement.features.portal.service;

import com.dev.hotelmanagement.features.media.enums.OwnerType;
import com.dev.hotelmanagement.features.media.model.Media;
import com.dev.hotelmanagement.features.media.repo.MediaRepo;
import com.dev.hotelmanagement.features.portal.dto.response.PublicRoomDetailResponse;
import com.dev.hotelmanagement.features.portal.dto.response.PublicRoomResponse;
import com.dev.hotelmanagement.features.portal.filters.PublicRoomFilter;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.repo.ReservationRepo;
import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import com.dev.hotelmanagement.features.room.model.Room;
import com.dev.hotelmanagement.features.room.repo.RoomRepo;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.exceptions.custom.NotFoundException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.temporal.ChronoUnit;
import java.util.List;
import java.util.Objects;
import java.util.Set;
import java.util.UUID;

import static com.dev.hotelmanagement.features.portal.specification.PublicRoomSpecification.withFilter;

@Service
@Transactional
@RequiredArgsConstructor
public class PublicRoomService {

    // Visitors may only sort by what they can see; sorting by status would leak it through the order
    private static final Set<String> SORTABLE = Set.of("pricePerNight", "capacity", "type", "roomNumber");

    private final RoomRepo roomRepo;
    private final MediaRepo mediaRepo;
    private final ReservationRepo reservationRepo;

    @Transactional(readOnly = true)
    public PageResponse<PublicRoomResponse> searchRooms(PublicRoomFilter filter, Pageable pageable) {
        Integer nights = validateDates(filter.getCheckInDate(), filter.getCheckOutDate());
        validateSort(pageable);

        Page<PublicRoomResponse> rooms = roomRepo.findAll(withFilter(filter), pageable)
                .map(room -> PublicRoomResponse.from(room, nights));
        return PageResponse.from(rooms);
    }

    @Transactional(readOnly = true)
    public PublicRoomDetailResponse getRoom(UUID roomId, LocalDate checkIn, LocalDate checkOut) {
        Room room = roomRepo.findByIdAndDeletedAtIsNull(roomId)
                .filter(found -> found.getStatus() != RoomStatus.MAINTENANCE)
                .orElseThrow(() -> new NotFoundException("Room not found"));

        Integer nights = validateDates(checkIn, checkOut);
        Boolean available = nights == null ? null
                : reservationRepo.countOverlapping(roomId, ReservationStatus.ACTIVE, checkIn, checkOut) == 0;

        // The cover goes first
        List<String> images = mediaRepo.findByOwnerIdAndOwnerTypeOrderByCreatedAtAsc(roomId, OwnerType.ROOM)
                .stream()
                .map(Media::getUrl)
                .sorted((a, b) -> Boolean.compare(
                        Objects.equals(b, room.getThumbnailUrl()), Objects.equals(a, room.getThumbnailUrl())))
                .toList();

        return new PublicRoomDetailResponse(PublicRoomResponse.from(room, nights), images, available);
    }

    // Helpers...

    // Both dates or none. Returns the number of nights, or null when no dates were given
    private static Integer validateDates(LocalDate checkIn, LocalDate checkOut) {
        if (checkIn == null && checkOut == null) {
            return null;
        }
        if (checkIn == null || checkOut == null) {
            throw new ValidationException("Provide both the check-in and the check-out date");
        }
        if (!checkOut.isAfter(checkIn)) {
            throw new ValidationException("Check-out date must be after the check-in date");
        }
        if (checkIn.isBefore(LocalDate.now())) {
            throw new ValidationException("Check-in date cannot be in the past");
        }
        return (int) ChronoUnit.DAYS.between(checkIn, checkOut);
    }

    private static void validateSort(Pageable pageable) {
        pageable.getSort().forEach(order -> {
            if (!SORTABLE.contains(order.getProperty())) {
                throw new ValidationException("Rooms can only be sorted by " + String.join(", ", SORTABLE));
            }
        });
    }
}
