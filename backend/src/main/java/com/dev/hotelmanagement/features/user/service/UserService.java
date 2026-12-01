package com.dev.hotelmanagement.features.user.service;

import com.dev.hotelmanagement.features.audit.dto.AuditRequest;
import com.dev.hotelmanagement.features.auth.dto.request.AccountDeletionRequest;
import com.dev.hotelmanagement.features.auth.dto.request.PasswordSetupRequest;
import com.dev.hotelmanagement.features.auth.repo.PasskeyRepo;
import com.dev.hotelmanagement.features.auth.repo.RefreshTokenRepo;
import com.dev.hotelmanagement.features.auth.service.helpers.AuthHelper;
import com.dev.hotelmanagement.features.auth.service.notification.EmailService;
import com.dev.hotelmanagement.features.auth.service.memory.OTPService;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import com.dev.hotelmanagement.features.user.dto.response.UserDetailedResponse;
import com.dev.hotelmanagement.features.user.mapper.UserMapper;
import com.dev.hotelmanagement.features.user.model.User;
import lombok.RequiredArgsConstructor;
import org.springframework.cache.annotation.CacheEvict;
import org.springframework.context.ApplicationEventPublisher;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.Instant;
import java.util.Map;
import java.util.UUID;

import static com.dev.hotelmanagement.features.audit.enums.AuditAction.ACCOUNT_SOFT_DELETED;
import static com.dev.hotelmanagement.features.audit.enums.AuditAction.PASSWORD_RESET;
import static com.dev.hotelmanagement.features.shared.constants.CacheConstants.*;

@Service
@Transactional
@RequiredArgsConstructor
public class UserService {

    private final AuthHelper authHelper;
    private final UserMapper userMapper;
    private final OTPService otpService;
    private final PasskeyRepo passkeyRepo;
    private final EmailService emailService;
    private final PasswordEncoder passwordEncoder;
    private final RefreshTokenRepo refreshTokenRepo;
    private final ApplicationEventPublisher eventPublisher;

    @Transactional(readOnly = true)
    public UserDetailedResponse getCurrentUser(UUID userId){
        User currentUser = authHelper.getUser(userId);
        return userMapper.toDetailedDto(currentUser);
    }

    public void initiateDeletion(UUID userId) {
        User currentUser = authHelper.getUser(userId);
        String code = otpService.generateOtp(currentUser.getId().toString());
        emailService.sendAccountDeletionCode(currentUser, code);
    }

    @CacheEvict(cacheNames = USERS, key = "#userId")
    public void confirmDeletion(UUID userId, AccountDeletionRequest request) {
        User currentUser = authHelper.getUserFromDatabase(userId);

        // The emailed, attempt-limited code is checked first: someone holding only a stolen access token
        // can never reach the password check, so this endpoint can't be used to guess passwords.
        otpService.validateOtp(currentUser.getId().toString(),
                request.otp().replaceAll("\\s+", ""));

        if (currentUser.getPassword() != null
                && (request.password() == null
                    || !passwordEncoder.matches(request.password(), currentUser.getPassword()))) {
            throw new ValidationException("Invalid password provided for account deletion.");
        }

        currentUser.setDeletedAt(Instant.now());
        refreshTokenRepo.deleteAllByUserId(currentUser.getId());
        passkeyRepo.deleteAllByUserId(currentUser.getId());

        eventPublisher.publishEvent(AuditRequest.log(currentUser, ACCOUNT_SOFT_DELETED,
                "User account has been soft deleted", Map.of()));
    }

    public void initiatePasswordSetup(UUID userId) {
        User user = authHelper.getUserFromDatabase(userId);
        requireNoPassword(user);

        String code = otpService.generateOtp(PASSWORD_SETUP_OTP + userId);
        emailService.sendPasswordSetupCode(user, code);
    }

    @CacheEvict(cacheNames = USERS, key = "#userId")
    public void setupPassword(PasswordSetupRequest passwordSetupRequest, UUID userId){
        User user = authHelper.getUserFromDatabase(userId);
        requireNoPassword(user);

        // The emailed code proves whoever holds this session also controls the inbox,
        // so a stolen access token alone can't add a login credential.
        otpService.validateOtp(PASSWORD_SETUP_OTP + userId,
                passwordSetupRequest.otp().replaceAll("\\s+", ""));

        user.setPassword(passwordEncoder.encode(passwordSetupRequest.password()));
        authHelper.resolveAuthProviders(user, "LOCAL");

        eventPublisher.publishEvent(AuditRequest.log(user, PASSWORD_RESET,
                "Password set up for an account that had none"));
    }

    private void requireNoPassword(User user) {
        if (user.getPassword() != null) {
            throw new ValidationException("Password has been setup for this account already");
        }
    }
}
