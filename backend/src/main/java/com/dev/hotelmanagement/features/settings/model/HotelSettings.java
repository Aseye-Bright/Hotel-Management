package com.dev.hotelmanagement.features.settings.model;

import com.dev.hotelmanagement.features.settings.enums.MomoNetwork;
import com.dev.hotelmanagement.features.shared.model.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

// A single row. The MoMo details stay empty until the admin sets them, and online booking stays closed until then
@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "hotel_settings")
public class HotelSettings extends BaseEntity {

    private String momoNumber;
    private String momoAccountName;

    @Enumerated(EnumType.STRING)
    private MomoNetwork momoNetwork;

    // Share of the stay total asked up front when booking online
    @Column(nullable = false)
    private int depositPercent = 50;

    // How long the dates stay held while the guest pays the deposit
    @Column(nullable = false)
    private int holdMinutes = 60;

    // Cancel at least this many hours before check-in to get the deposit back
    @Column(nullable = false)
    private int freeCancellationHours = 48;

    // Always true; the unique constraint keeps the table at one row
    @Column(nullable = false, unique = true)
    private boolean singleton = true;

}
