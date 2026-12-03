package com.dev.hotelmanagement.features.portal.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.dto.response.AuthResponse;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.auth.service.memory.EVTService;
import com.dev.hotelmanagement.features.auth.service.notification.EmailService;
import com.dev.hotelmanagement.features.guest.dto.request.CreateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.request.UpdateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.response.GuestResponse;
import com.dev.hotelmanagement.features.guest.mapper.GuestMapper;
import com.dev.hotelmanagement.features.guest.model.Guest;
import com.dev.hotelmanagement.features.guest.repo.GuestRepo;
import com.dev.hotelmanagement.features.portal.dto.request.RegisterGuestRequest;
import com.dev.hotelmanagement.features.portal.dto.request.SaveProfileRequest;
import com.dev.hotelmanagement.features.shared.exceptions.custom.AlreadyExistException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.NotFoundException;
import com.dev.hotelmanagement.features.user.enums.Role;
import com.dev.hotelmanagement.features.user.model.User;
import com.dev.hotelmanagement.features.user.repo.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;

@Service
@Transactional
@RequiredArgsConstructor
public class PortalAccountService {

    private final UserRepo userRepo;
    private final GuestRepo guestRepo;
    private final GuestMapper guestMapper;
    private final AuthHelper authHelper;
    private final EVTService evtService;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;
    private final ApplicationEventPublisher eventPublisher;

    // Built by hand (not through AuthService.register / the mapper) because User.role defaults to RECEPTIONIST:
    // a guest account must always be created with the GUEST role, never by falling back on that default
    public AuthResponse registerGuest(RegisterGuestRequest request) {
        authHelper.validateEmailNotRegistered(request.email());

        User user = new User();
        user.setEmail(request.email());
        user.setFirstName(request.firstName().trim());
        user.setLastName(request.lastName().trim());
        user.setPassword(passwordEncoder.encode(request.password()));
        user.setProvider("LOCAL");
        user.setRole(Role.GUEST);
        User saved = userRepo.save(user);

        String rawToken = evtService.generateEVT(saved.getId().toString(), null);
        emailService.sendVerificationEmail(saved, rawToken);

        authHelper.cacheUser(saved);
        return authHelper.createAuthResponse(saved, REGISTER);
    }

    @Transactional(readOnly = true)
    public GuestResponse getProfile(UUID userId) {
        Guest guest = guestRepo.findByUserIdAndDeletedAtIsNull(userId)
                .orElseThrow(() -> new NotFoundException("Profile not completed yet"));
        return guestMapper.toDto(guest);
    }

    // Creates the guest's record the first time, updates it afterwards. The email always comes from the account
    public GuestResponse saveProfile(UUID userId, SaveProfileRequest request) {
        User user = authHelper.getUser(userId);
        Guest existing = guestRepo.findByUserIdAndDeletedAtIsNull(userId).orElse(null);

        if (existing == null) {
            Guest guest = guestMapper.toEntity(new CreateGuestRequest(
                    request.firstName(), request.lastName(), request.phone(),
                    user.getEmail(), request.idType(), request.idNumber()));

            if (guestRepo.existsByIdTypeAndIdNumberAndDeletedAtIsNull(guest.getIdType(), guest.getIdNumber())) {
                throw new AlreadyExistException("This ID is already registered, please contact the hotel");
            }

            guest.setUserId(userId);
            Guest saved = guestRepo.save(guest);

            eventPublisher.publishEvent(AuditRequest.log(user, GUEST_CREATED,
                    "Guest completed their profile",
                    Map.of("guest", saved.getFirstName() + " " + saved.getLastName())));

            return guestMapper.toDto(saved);
        }

        guestMapper.updateEntity(new UpdateGuestRequest(
                request.firstName(), request.lastName(), request.phone(),
                user.getEmail(), request.idType(), request.idNumber()), existing);

        if (guestRepo.existsByIdTypeAndIdNumberAndDeletedAtIsNullAndIdNot(
                existing.getIdType(), existing.getIdNumber(), existing.getId())) {
            throw new AlreadyExistException("This ID is already registered, please contact the hotel");
        }

        eventPublisher.publishEvent(AuditRequest.log(user, GUEST_UPDATED,
                "Guest updated their profile",
                Map.of("guest", existing.getFirstName() + " " + existing.getLastName())));

        return guestMapper.toDto(existing);
    }
}
