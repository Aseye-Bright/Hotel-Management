package com.dev.hotelmanagement.features.room.repo;

import com.dev.hotelmanagement.features.room.model.Room;
import jakarta.persistence.LockModeType;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface RoomRepo extends JpaRepository<Room, UUID>, JpaSpecificationExecutor<Room> {

    Optional<Room> findByIdAndDeletedAtIsNull(UUID id);

    boolean existsByRoomNumberAndDeletedAtIsNull(String roomNumber);

    boolean existsByRoomNumberAndDeletedAtIsNullAndIdNot(String roomNumber, UUID id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select r from Room r where r.id = :id and r.deletedAt is null")
    Optional<Room> findByIdForUpdate(@Param("id") UUID id);
}