package com.dev.hotelmanagement.features.guest.repo;

import com.dev.hotelmanagement.features.guest.enums.GuestIdType;
import com.dev.hotelmanagement.features.guest.model.Guest;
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
public interface GuestRepo extends JpaRepository<Guest, UUID>, JpaSpecificationExecutor<Guest> {

    Optional<Guest> findByIdAndDeletedAtIsNull(UUID id);

    Optional<Guest> findByUserIdAndDeletedAtIsNull(UUID userId);

    boolean existsByIdTypeAndIdNumberAndDeletedAtIsNull(GuestIdType idType, String idNumber);

    boolean existsByIdTypeAndIdNumberAndDeletedAtIsNullAndIdNot(GuestIdType idType, String idNumber, UUID id);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select g from Guest g where g.id = :id and g.deletedAt is null")
    Optional<Guest> findByIdForUpdate(@Param("id") UUID id);
}
