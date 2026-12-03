package com.dev.hotelmanagement.features.billing.model;

import com.dev.hotelmanagement.features.billing.enums.InvoiceStatus;
import com.dev.hotelmanagement.features.billing.enums.PaymentMethod;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.shared.model.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;

@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "invoices")
public class Invoice extends BaseEntity {

    @Column(nullable = false, unique = true)
    private String invoiceNumber;

    // One invoice per reservation
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "reservation_id", nullable = false, unique = true)
    private Reservation reservation;

    // Snapshot of the stay at check-out: an invoice is a financial record, so later edits to the guest,
    // the room or its price must never change it
    @Column(nullable = false)
    private String guestName;

    @Column(nullable = false)
    private String roomNumber;

    @Column(nullable = false)
    private LocalDate checkInDate;

    @Column(nullable = false)
    private LocalDate checkOutDate;

    @Column(nullable = false)
    private int nights;

    @Column(nullable = false, precision = 10, scale = 2)
    private BigDecimal pricePerNight;

    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal totalAmount;

    // The confirmed MoMo deposit, already paid; the balance due is totalAmount minus this
    @ColumnDefault("0")
    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal depositPaid = BigDecimal.ZERO;

    @Enumerated(EnumType.STRING)
    @ColumnDefault("'UNPAID'")
    @Column(nullable = false)
    private InvoiceStatus status = InvoiceStatus.UNPAID;

    @Enumerated(EnumType.STRING)
    private PaymentMethod paymentMethod;

    private Instant paidAt;

}
