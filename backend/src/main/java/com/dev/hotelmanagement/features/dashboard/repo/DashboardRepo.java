package com.dev.hotelmanagement.features.dashboard.repo;

import com.dev.hotelmanagement.features.billing.enums.InvoiceStatus;
import com.dev.hotelmanagement.features.payment.enums.PaymentStatus;
import com.dev.hotelmanagement.features.reservation.enums.ReservationSource;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.room.enums.RoomStatus;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.Repository;
import org.springframework.data.repository.query.Param;

import java.math.BigDecimal;
import java.time.Instant;
import java.time.LocalDate;
import java.util.Collection;
import java.util.List;
import java.util.UUID;

// Read-only queries for the dashboard, across rooms, reservations, payments and invoices.
// It hangs off Reservation only because Spring Data needs an entity; nothing here writes
@org.springframework.stereotype.Repository
public interface DashboardRepo extends Repository<Reservation, UUID> {

    interface RoomStatusCount {
        RoomStatus getStatus();

        long getTotal();
    }

    interface BookingCount {
        ReservationSource getSource();

        ReservationStatus getStatus();

        long getTotal();
    }

    // ---- Rooms

    @Query("select r.status as status, count(r) as total from Room r where r.deletedAt is null group by r.status")
    List<RoomStatusCount> countRoomsByStatus();

    @Query("select count(r) from Room r where r.deletedAt is null")
    long countRooms();

    // ---- Needs attention

    long countByStatus(ReservationStatus status);

    long countByStatusAndCheckOutDateBefore(ReservationStatus status, LocalDate date);

    long countByStatusAndCheckInDateBefore(ReservationStatus status, LocalDate date);

    @Query("select count(p) from Payment p where p.status = :status")
    long countPayments(@Param("status") PaymentStatus status);

    @Query("select count(i) from Invoice i where i.status = :status")
    long countInvoices(@Param("status") InvoiceStatus status);

    // ---- Today

    @Query("""
            select r from Reservation r
            join fetch r.guest
            join fetch r.room rm
            where r.status in :statuses and r.checkInDate = :date
            order by rm.roomNumber
            """)
    List<Reservation> findArrivals(@Param("statuses") Collection<ReservationStatus> statuses,
                                   @Param("date") LocalDate date,
                                   Pageable pageable);

    @Query("""
            select r from Reservation r
            join fetch r.guest
            join fetch r.room rm
            where r.status in :statuses and r.checkOutDate = :date
            order by rm.roomNumber
            """)
    List<Reservation> findDepartures(@Param("statuses") Collection<ReservationStatus> statuses,
                                     @Param("date") LocalDate date,
                                     Pageable pageable);

    // ---- Overview and calendar

    // Every stay that touches the window; the caller works out the nights that fall inside it
    @Query("""
            select r from Reservation r
            join fetch r.room
            where r.status in :statuses and r.checkInDate <= :to and r.checkOutDate >= :from
            """)
    List<Reservation> findStaysTouching(@Param("statuses") Collection<ReservationStatus> statuses,
                                        @Param("from") LocalDate from,
                                        @Param("to") LocalDate to);

    @Query("""
            select r.source as source, r.status as status, count(r) as total
            from Reservation r
            where r.createdAt >= :start and r.createdAt < :end
            group by r.source, r.status
            """)
    List<BookingCount> countBookingsCreated(@Param("start") Instant start, @Param("end") Instant end);

    // ---- Money (the sums are null when there are no rows)

    @Query("select sum(i.totalAmount) from Invoice i where i.createdAt >= :start and i.createdAt < :end")
    BigDecimal sumInvoiced(@Param("start") Instant start, @Param("end") Instant end);

    @Query("""
            select sum(i.totalAmount) from Invoice i
            where i.status = :status and i.createdAt >= :start and i.createdAt < :end
            """)
    BigDecimal sumInvoicedByStatus(@Param("status") InvoiceStatus status,
                                   @Param("start") Instant start,
                                   @Param("end") Instant end);

    @Query("select sum(i.totalAmount - i.depositPaid) from Invoice i where i.status = :status")
    BigDecimal sumOutstanding(@Param("status") InvoiceStatus status);

    // Confirmed deposits for stays that have not happened yet
    @Query("""
            select sum(p.amount) from Payment p
            where p.status = :status and p.reservation.status = :reservationStatus
            """)
    BigDecimal sumDepositsHeld(@Param("status") PaymentStatus status,
                               @Param("reservationStatus") ReservationStatus reservationStatus);

    @Query("select sum(p.amount) from Payment p where p.status = :status")
    BigDecimal sumPayments(@Param("status") PaymentStatus status);
}
