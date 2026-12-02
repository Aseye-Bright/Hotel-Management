package com.dev.hotelmanagement.features.media.model;

import com.dev.hotelmanagement.features.media.enums.MediaType;
import com.dev.hotelmanagement.features.media.enums.OwnerType;
import com.dev.hotelmanagement.features.shared.model.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.UUID;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "media")
public class Media extends BaseEntity {

    // The Cloudinary public id
    @Column(nullable = false, unique = true)
    private String bucketKey;

    @Column(nullable = false)
    private String url;

    @Column(nullable = false)
    private UUID ownerId;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private OwnerType ownerType;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private MediaType mediaType;
}
