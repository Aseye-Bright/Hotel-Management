package com.dev.hotelmanagement.features.staff.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.repo.PasskeyRepo;
import com.dev.hotelmanagement.features.auth.repo.RefreshTokenRepo;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.auth.service.memory.PRTService;
import com.dev.hotelmanagement.features.auth.service.notification.EmailService;
import com.dev.hotelmanagement.features.shared.dto.PageResponse;
import com.dev.hotelmanagement.features.shared.exceptions.custom.NotFoundException;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import com.dev.hotelmanagement.features.staff.dto.request.ChangeRoleRequest;
import com.dev.hotelmanagement.features.staff.dto.request.CreateStaffRequest;
import com.dev.hotelmanagement.features.staff.dto.response.StaffResponse;
import com.dev.hotelmanagement.features.staff.mapper.StaffMapper;
import com.dev.hotelmanagement.features.user.enums.Role;
import com.dev.hotelmanagement.features.user.model.User;
import com.dev.hotelmanagement.features.user.repo.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.*;
import static com.dev.hotelmanagement.features.shared.constants.CacheConstants.USERS;

@Service
@Transactional
@RequiredArgsConstructor
public class StaffService {

    private final UserRepo userRepo;
    private final AuthHelper authHelper;
    private final PRTService prtService;
    private final StaffMapper staffMapper;
    private final PasskeyRepo passkeyRepo;
    private final EmailService emailService;
    private final RefreshTokenRepo refreshTokenRepo;
    private final ApplicationEventPublisher eventPublisher;

    public StaffResponse createStaff(UUID adminId, CreateStaffRequest request) {
        User admin = authHelper.getUser(adminId);
        if (request.role() == Role.GUEST) {
            throw new ValidationException("GUEST is not a staff role");
        }

        authHelper.validateEmailNotRegistered(request.email());

        User staff = new User();
        staff.setEmail(request.email());
        staff.setFirstName(request.firstName().trim());
        staff.setLastName(request.lastName().trim());
        staff.setRole(request.role());
        User saved = userRepo.save(staff);

        // No password yet: the staff member sets their own through the emailed reset link
        String rawToken = prtService.generatePRT(saved.getId().toString());
        emailService.sendStaffInviteEmail(saved, rawToken);

        eventPublisher.publishEvent(AuditRequest.log(admin, STAFF_CREATED,
                "Admin created a staff account",
                Map.of("staff email", saved.getEmail(), "role", saved.getRole().name())));

        return staffMapper.toDto(saved);
    }

    @Transactional(readOnly = true)
    public PageResponse<StaffResponse> getAllStaff(Pageable pageable) {
        Page<StaffResponse> page = userRepo.findAllByDeletedAtIsNullAndRoleNot(Role.GUEST, pageable)
                .map(staffMapper::toDto);
        return PageResponse.from(page);
    }

    @CacheEvict(cacheNames = USERS, key = "#staffId")
    public StaffResponse changeRole(UUID adminId, UUID staffId, ChangeRoleRequest request) {
        if (adminId.equals(staffId)) {
            throw new ValidationException("You cannot change your own role");
        }

        User admin = authHelper.getUser(adminId);
        User staff = findStaff(staffId);
        Role oldRole = staff.getRole();

        if (request.role() == Role.GUEST) {
            throw new ValidationException("GUEST is not a staff role");
        }

        if (oldRole == request.role()) {
            throw new ValidationException("Staff member already has this role");
        }

        staff.setRole(request.role());

        eventPublisher.publishEvent(AuditRequest.log(admin, STAFF_ROLE_CHANGED,
                "Admin changed a staff member's role",
                Map.of("staff email", staff.getEmail(),
                        "from", oldRole.name(), "to", request.role().name())));

        return staffMapper.toDto(staff);
    }

    @CacheEvict(cacheNames = USERS, key = "#staffId")
    public void deactivateStaff(UUID adminId, UUID staffId) {
        if (adminId.equals(staffId)) {
            throw new ValidationException("You cannot deactivate your own account");
        }

        User admin = authHelper.getUser(adminId);
        User staff = findStaff(staffId);

        staff.setDeletedAt(Instant.now());
        refreshTokenRepo.deleteAllByUserId(staff.getId());
        passkeyRepo.deleteAllByUserId(staff.getId());

        eventPublisher.publishEvent(AuditRequest.log(admin, STAFF_DEACTIVATED,
                "Admin deactivated a staff account",
                Map.of("staff email", staff.getEmail())));
    }

    public void resendInvite(UUID staffId) {
        User staff = findStaff(staffId);

        if (staff.getPassword() != null) {
            throw new ValidationException("This staff member has already set a password");
        }

        String rawToken = prtService.generatePRT(staff.getId().toString());
        emailService.sendStaffInviteEmail(staff, rawToken);
    }

    // Helpers...

    // Guests live in the same users table but are not staff, so the staff endpoints must never reach them
    private User findStaff(UUID staffId) {
        User user = authHelper.getUserFromDatabase(staffId);

        if (user.getRole() == Role.GUEST) {
            throw new NotFoundException("Staff member not found");
        }

        return user;
    }
}
