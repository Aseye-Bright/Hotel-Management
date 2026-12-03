package com.dev.hotelmanagement.features.payment.repo;

import com.dev.hotelmanagement.features.payment.enums.PaymentStatus;
import com.dev.hotelmanagement.features.payment.model.Payment;
import jakarta.persistence.LockModeType;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.domain.Specification;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.JpaSpecificationExecutor;
import org.springframework.data.jpa.repository.Lock;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;
import java.util.UUID;

@Repository
public interface PaymentRepo extends JpaRepository<Payment, UUID>, JpaSpecificationExecutor<Payment> {

    @EntityGraph(attributePaths = {"reservation", "reservation.guest"})
    Optional<Payment> findDetailedById(UUID id);

    // Loads reservation and guest with the page, so mapping a list does not fire queries per row
    @Override
    @EntityGraph(attributePaths = {"reservation", "reservation.guest"})
    Page<Payment> findAll(Specification<Payment> spec, Pageable pageable);

    @Lock(LockModeType.PESSIMISTIC_WRITE)
    @Query("select p from Payment p where p.id = :id")
    Optional<Payment> findByIdForUpdate(@Param("id") UUID id);

    // Only the id, never the entity: the payment itself must be read fresh after the reservation is locked
    @Query("select p.reservation.id from Payment p where p.id = :id")
    Optional<UUID> findReservationId(@Param("id") UUID id);

    List<Payment> findByReservationIdOrderByCreatedAtAsc(UUID reservationId);

    List<Payment> findByReservationIdAndStatus(UUID reservationId, PaymentStatus status);

    boolean existsByReservationIdAndStatus(UUID reservationId, PaymentStatus status);

    long countByReservationIdAndStatus(UUID reservationId, PaymentStatus status);

    boolean existsByTransactionId(String transactionId);

    // Null when there is no such payment
    @Query("select sum(p.amount) from Payment p where p.reservation.id = :reservationId and p.status = :status")
    BigDecimal sumAmount(@Param("reservationId") UUID reservationId, @Param("status") PaymentStatus status);
}
