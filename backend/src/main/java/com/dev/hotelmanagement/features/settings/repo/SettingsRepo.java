package com.dev.hotelmanagement.features.settings.repo;

import com.dev.hotelmanagement.features.settings.model.HotelSettings;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;
import java.util.UUID;

@Repository
public interface SettingsRepo extends JpaRepository<HotelSettings, UUID> {

    Optional<HotelSettings> findFirstByOrderByCreatedAtAsc();
}
