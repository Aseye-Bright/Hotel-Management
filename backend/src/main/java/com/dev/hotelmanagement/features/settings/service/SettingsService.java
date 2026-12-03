package com.dev.hotelmanagement.features.settings.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.settings.dto.request.UpdateSettingsRequest;
import com.dev.hotelmanagement.features.settings.dto.response.SettingsResponse;
import com.dev.hotelmanagement.features.settings.mapper.SettingsMapper;
import com.dev.hotelmanagement.features.settings.model.HotelSettings;
import com.dev.hotelmanagement.features.settings.repo.SettingsRepo;
import com.dev.hotelmanagement.features.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;

@Service
@Transactional
@RequiredArgsConstructor
public class SettingsService {

    private final SettingsRepo settingsRepo;
    private final SettingsMapper settingsMapper;
    private final AuthHelper authHelper;
    private final ApplicationEventPublisher eventPublisher;

    public SettingsResponse getSettings() {
        return settingsMapper.toDto(loadSettings());
    }

    public SettingsResponse updateSettings(UUID staffId, UpdateSettingsRequest request) {
        User actor = authHelper.getUser(staffId);
        HotelSettings settings = loadSettings();

        settingsMapper.updateEntity(request, settings);

        eventPublisher.publishEvent(AuditRequest.log(actor, SETTINGS_UPDATED,
                "Admin updated the hotel settings",
                Map.of("momo network", settings.getMomoNetwork().name(),
                        "deposit percent", String.valueOf(settings.getDepositPercent()),
                        "hold minutes", String.valueOf(settings.getHoldMinutes()))));

        return settingsMapper.toDto(settings);
    }

    // The single settings row; created with the defaults the first time it is needed.
    // Also used by the portal booking service
    public HotelSettings loadSettings() {
        return settingsRepo.findFirstByOrderByCreatedAtAsc()
                .orElseGet(() -> settingsRepo.save(new HotelSettings()));
    }
}
