package com.dev.hotelmanagement.features.payment.model;

import com.dev.hotelmanagement.features.payment.enums.PaymentStatus;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.shared.model.BaseEntity;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;
import org.hibernate.annotations.ColumnDefault;

import java.math.BigDecimal;
import java.time.Instant;

// A MoMo deposit for an online booking: the guest sends the money by hand and submits the transaction id,
// then staff check the MoMo app and confirm or reject it
@Entity
@Getter
@Setter
@NoArgsConstructor
@Table(name = "payments")
public class Payment extends BaseEntity {

    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "reservation_id", nullable = false)
    private Reservation reservation;

    // The deposit the booking asked for; staff compare it with what really arrived before confirming
    @Column(nullable = false, precision = 12, scale = 2)
    private BigDecimal amount;

    // MoMo's own reference. Unique, so one transaction can never pay for two bookings
    @Column(nullable = false, unique = true)
    private String transactionId;

    @Column(nullable = false)
    private String senderNumber;

    @Enumerated(EnumType.STRING)
    @ColumnDefault("'SUBMITTED'")
    @Column(nullable = false)
    private PaymentStatus status = PaymentStatus.SUBMITTED;

    // The reason when rejected, the refund's MoMo reference when refunded
    private String note;

    private Instant decidedAt;

}
