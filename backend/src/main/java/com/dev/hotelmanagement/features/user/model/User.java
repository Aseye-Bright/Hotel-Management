package com.dev.hotelmanagement.features.user.model;

import com.dev.hotelmanagement.features.shared.model.BaseEntity;
import com.dev.hotelmanagement.features.user.enums.Role;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;

import java.time.Instant;
import java.util.Arrays;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "users")
public class User extends BaseEntity {

    @Column(nullable = false, unique = true)
    private String email;

    private String password;
    private String firstName;
    private String lastName;
    private String picture;
    private Instant lockedUntil;
    private Instant deletedAt;
    private String provider;

    private boolean emailVerified = false;
    private boolean isLocked = false;
    private int failedLoginAttempts = 0;

    @Enumerated(EnumType.STRING)
    @ColumnDefault("'RECEPTIONIST'")
    @Column(nullable = false)
    private Role role = Role.RECEPTIONIST;


    // Helpers...

    public boolean hasProvider(String name) {
        return provider == null || !Arrays.asList(provider.split(",")).contains(name);
    }

    public String displayName() {
        boolean noFirst = isUnset(firstName);
        boolean noLast = isUnset(lastName);

        if (noFirst && noLast) return null;
        if (noLast) return firstName.trim();
        if (noFirst) return lastName.trim();
        return firstName.trim() + " " + lastName.trim();
    }

    private static boolean isUnset(String value) {
        return value == null || value.isBlank();
    }

}
