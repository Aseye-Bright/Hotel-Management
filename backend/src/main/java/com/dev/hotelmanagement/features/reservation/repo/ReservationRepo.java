package com.dev.hotelmanagement.features.reservation.repo;

import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.room.model.Room;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.time.Instant;
import java.time.LocalDate;
import java.util.Collection;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface ReservationRepo extends JpaRepository<Reservation, UUID>, JpaSpecificationExecutor<Reservation> {

    @EntityGraph(attributePaths = {"guest", "room"})
    Optional<Reservation> findDetailedById(UUID id);

    // Loads guest and room together with the page, so mapping a list does not fire a query per row
    @Override
    @EntityGraph(attributePaths = {"guest", "room"})
    Page<Reservation> findAll(Specification<Reservation> spec, Pageable pageable);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select r from Reservation r where r.id = :id")
    Optional<Reservation> findByIdForUpdate(@Param("id") UUID id);

    // Overlap rule: existing.checkIn < new.checkOut AND existing.checkOut > new.checkIn
    @Query("""
            select count(r) from Reservation r
            where r.room.id = :roomId
              and r.status in :statuses
              and r.checkInDate < :checkOut
              and r.checkOutDate > :checkIn
            """)
    long countOverlapping(@Param("roomId") UUID roomId,
                          @Param("statuses") Collection<ReservationStatus> statuses,
                          @Param("checkIn") LocalDate checkIn,
                          @Param("checkOut") LocalDate checkOut);

    boolean existsByRoomIdAndStatusIn(UUID roomId, Collection<ReservationStatus> statuses);

    boolean existsByGuestIdAndStatusIn(UUID guestId, Collection<ReservationStatus> statuses);

    long countByGuestIdAndStatus(UUID guestId, ReservationStatus status);

    boolean existsByBookingCode(String bookingCode);

    @Query("select r.id from Reservation r where r.status = :status and r.holdExpiresAt < :now")
    List<UUID> findExpiredHoldIds(@Param("status") ReservationStatus status, @Param("now") Instant now);

    @Query("""
            select r from Room r
            where r.deletedAt is null
              and r.capacity >= :minCapacity
              and not exists (
                  select 1 from Reservation x
                  where x.room = r
                    and x.status in :statuses
                    and x.checkInDate < :checkOut
                    and x.checkOutDate > :checkIn)
            """)
    Page<Room> findAvailableRooms(@Param("checkIn") LocalDate checkIn,
                                  @Param("checkOut") LocalDate checkOut,
                                  @Param("minCapacity") int minCapacity,
                                  @Param("statuses") Collection<ReservationStatus> statuses,
                                  Pageable pageable);
}
