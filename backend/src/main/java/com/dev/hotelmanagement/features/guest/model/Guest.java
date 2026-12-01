package com.dev.hotelmanagement.features.guest.model;

import com.dev.hotelmanagement.features.guest.enums.GuestIdType;
import com.dev.hotelmanagement.features.shared.model.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.time.Instant;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "guests")
public class Guest extends BaseEntity {

    @Column(nullable = false)
    private String firstName;

    @Column(nullable = false)
    private String lastName;

    @Column(nullable = false)
    private String phone;

    private String email;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private GuestIdType idType;

    // idType + idNumber is unique among non-deleted guests; enforced in GuestService so a soft-deleted guest's ID can be reused
    @Column(nullable = false)
    private String idNumber;

    private Instant deletedAt;

}
