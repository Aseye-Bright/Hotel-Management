package com.dev.hotelmanagement.features.shared.config.seed;

import com.dev.hotelmanagement.features.user.enums.Role;
import com.dev.hotelmanagement.features.user.model.User;
import com.dev.hotelmanagement.features.user.repo.UserRepo;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

/**
 * Creates the first ADMIN on startup from ADMIN_EMAIL / ADMIN_PASSWORD, because accounts can only be
 * created by an admin. If the email already exists it is promoted to ADMIN. Leave ADMIN_EMAIL blank to skip.
 */
@Slf4j
@Component
@RequiredArgsConstructor
public class AdminSeeder implements ApplicationRunner {

    private static final int MIN_PASSWORD_LENGTH = 8;

    private final UserRepo userRepo;
    private final PasswordEncoder passwordEncoder;

    @Value("${app.admin.email:}")
    private String adminEmail;

    @Value("${app.admin.password:}")
    private String adminPassword;

    @Override
    @Transactional
    public void run(ApplicationArguments args) {
        if (adminEmail == null || adminEmail.isBlank()) {
            log.info("ADMIN_EMAIL is not set, skipping admin seed");
            return;
        }

        Optional<User> existing = userRepo.findByEmail(adminEmail.trim());

        if (existing.isPresent()) {
            User user = existing.get();

            if (user.getDeletedAt() != null) {
                log.warn("The configured admin account is deactivated, skipping admin seed");
            } else if (user.getRole() != Role.ADMIN) {
                user.setRole(Role.ADMIN);
                log.info("Existing account promoted to ADMIN");
            }
            return;
        }

        if (adminPassword == null || adminPassword.length() < MIN_PASSWORD_LENGTH) {
            log.warn("ADMIN_PASSWORD is missing or shorter than {} characters, admin not seeded", MIN_PASSWORD_LENGTH);
            return;
        }

        User admin = new User();
        admin.setEmail(adminEmail.trim());
        admin.setFirstName("Admin");
        admin.setPassword(passwordEncoder.encode(adminPassword));
        admin.setRole(Role.ADMIN);
        admin.setEmailVerified(true);
        admin.setProvider("LOCAL");
        userRepo.save(admin);

        log.info("First admin account created");
    }
}
