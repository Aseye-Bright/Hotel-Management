package com.dev.hotelmanagement.features.media.repo;

import com.dev.hotelmanagement.features.media.enums.OwnerType;
import com.dev.hotelmanagement.features.media.model.Media;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface MediaRepo extends JpaRepository<Media, UUID> {

    long countByOwnerIdAndOwnerType(UUID ownerId, OwnerType ownerType);

    boolean existsByBucketKey(String bucketKey);

    List<Media> findByOwnerIdAndOwnerTypeOrderByCreatedAtAsc(UUID ownerId, OwnerType ownerType);

    Optional<Media> findByIdAndOwnerIdAndOwnerType(UUID id, UUID ownerId, OwnerType ownerType);

    Optional<Media> findFirstByOwnerIdAndOwnerTypeAndIdNotOrderByCreatedAtAsc(
            UUID ownerId, OwnerType ownerType, UUID id);
}
