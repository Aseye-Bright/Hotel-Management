package com.dev.hotelmanagement.features.dashboard.service;

import com.dev.hotelmanagement.features.billing.enums.InvoiceStatus;
import com.dev.hotelmanagement.features.dashboard.dto.response.*;
import com.dev.hotelmanagement.features.dashboard.enums.Granularity;
import com.dev.hotelmanagement.features.dashboard.repo.DashboardRepo;
import com.dev.hotelmanagement.features.dashboard.repo.DashboardRepo.BookingCount;
import com.dev.hotelmanagement.features.dashboard.repo.DashboardRepo.RoomStatusCount;
import com.dev.hotelmanagement.features.payment.enums.PaymentStatus;
import com.dev.hotelmanagement.features.reservation.enums.ReservationSource;
import com.dev.hotelmanagement.features.reservation.enums.ReservationStatus;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import com.dev.hotelmanagement.features.room.enums.RoomType;
import com.dev.hotelmanagement.features.shared.exceptions.custom.ValidationException;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.PageRequest;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;
import java.math.RoundingMode;
import java.time.Instant;
import java.time.LocalDate;
import java.time.YearMonth;
import java.time.ZoneId;
import java.time.temporal.ChronoUnit;
import java.util.ArrayList;
import java.util.EnumMap;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import static com.dev.hotelmanagement.features.dashboard.constants.DashboardConstants.*;

// Everything here is read-only. "Today" and the day boundaries use the server's timezone, like the rest of the app.
// Occupied nights and revenue count the nights of CONFIRMED, CHECKED_IN and CHECKED_OUT stays at the rate locked in
// when they were booked, so a range reaching into the future includes what is already booked.
// The stays are added up in memory, which is plenty for a hotel of this size
@Service
@Transactional
@RequiredArgsConstructor
public class DashboardService {

    private static final BigDecimal HUNDRED = BigDecimal.valueOf(100);

    private final DashboardRepo dashboardRepo;

    @Transactional(readOnly = true)
    public TodayResponse getToday() {
        LocalDate today = LocalDate.now();
        PageRequest firstPage = PageRequest.of(0, MAX_LIST_SIZE);

        List<StayItem> arrivals = dashboardRepo
                .findArrivals(List.of(ReservationStatus.CONFIRMED, ReservationStatus.CHECKED_IN), today, firstPage)
                .stream().map(StayItem::from).toList();

        List<StayItem> departures = dashboardRepo
                .findDepartures(List.of(ReservationStatus.CHECKED_IN, ReservationStatus.CHECKED_OUT), today, firstPage)
                .stream().map(StayItem::from).toList();

        AttentionCounts attention = new AttentionCounts(
                dashboardRepo.countPayments(PaymentStatus.SUBMITTED),
                dashboardRepo.countPayments(PaymentStatus.REFUND_DUE),
                dashboardRepo.countInvoices(InvoiceStatus.UNPAID),
                dashboardRepo.countByStatus(ReservationStatus.PENDING_PAYMENT),
                dashboardRepo.countByStatusAndCheckOutDateBefore(ReservationStatus.CHECKED_IN, today),
                dashboardRepo.countByStatusAndCheckInDateBefore(ReservationStatus.CONFIRMED, today));

        return new TodayResponse(
                today,
                Instant.now(),
                roomBoard(),
                dashboardRepo.countByStatus(ReservationStatus.CHECKED_IN),
                arrivals,
                departures,
                attention);
    }

    @Transactional(readOnly = true)
    public OverviewResponse getOverview(LocalDate from, LocalDate to, Granularity granularity) {
        Granularity mode = granularity == null ? Granularity.DAY : granularity;
        LocalDate end = to == null ? LocalDate.now() : to;
        LocalDate start = from == null ? end.minusDays(DEFAULT_RANGE_DAYS - 1L) : from;
        int days = validateRange(start, end);

        // The comparison period: the same number of days, right before this one
        LocalDate previousEnd = start.minusDays(1);
        LocalDate previousStart = previousEnd.minusDays(days - 1L);

        int rooms = (int) dashboardRepo.countRooms();

        // Add up every night of every stay that falls in either period
        Map<LocalDate, Totals> perDay = new HashMap<>();
        Map<RoomType, Totals> perType = new EnumMap<>(RoomType.class);

        for (Reservation stay : dashboardRepo.findStaysTouching(REVENUE_STATUSES, previousStart, end)) {
            LocalDate firstNight = latest(stay.getCheckInDate(), previousStart);
            LocalDate lastNight = earliest(stay.getCheckOutDate().minusDays(1), end);

            for (LocalDate night = firstNight; !night.isAfter(lastNight); night = night.plusDays(1)) {
                perDay.computeIfAbsent(night, day -> new Totals()).add(stay.getPricePerNight());

                if (!night.isBefore(start)) {
                    perType.computeIfAbsent(stay.getRoom().getType(), type -> new Totals())
                            .add(stay.getPricePerNight());
                }
            }
        }

        PeriodMetrics current = metrics(start, end, rooms, perDay);
        PeriodMetrics previous = metrics(previousStart, previousEnd, rooms, perDay);

        BigDecimal revenueChange = previous.roomRevenue().signum() == 0 ? null
                : current.roomRevenue().subtract(previous.roomRevenue())
                .multiply(HUNDRED)
                .divide(previous.roomRevenue(), 1, RoundingMode.HALF_UP);
        BigDecimal occupancyChange = current.occupancyRate().subtract(previous.occupancyRate());

        List<RoomTypeStat> byRoomType = new ArrayList<>();
        for (RoomType type : RoomType.values()) {
            Totals totals = perType.getOrDefault(type, new Totals());
            byRoomType.add(new RoomTypeStat(type, totals.nights, money(totals.revenue)));
        }

        return new OverviewResponse(
                start, end, mode, days, rooms,
                current, previous, revenueChange, occupancyChange,
                series(mode, start, end, rooms, perDay),
                byRoomType,
                bookingStats(start, end, previousStart, previousEnd),
                moneyStats(start, end));
    }

    @Transactional(readOnly = true)
    public CalendarResponse getCalendar(YearMonth month) {
        YearMonth target = month == null ? YearMonth.now() : month;
        LocalDate first = target.atDay(1);
        LocalDate last = target.atEndOfMonth();

        // [arrivals, departures, occupied rooms] for each day of the month
        Map<LocalDate, long[]> perDay = new HashMap<>();

        for (Reservation stay : dashboardRepo.findStaysTouching(REVENUE_STATUSES, first, last)) {
            if (!stay.getCheckInDate().isBefore(first) && !stay.getCheckInDate().isAfter(last)) {
                perDay.computeIfAbsent(stay.getCheckInDate(), day -> new long[3])[0]++;
            }
            if (!stay.getCheckOutDate().isBefore(first) && !stay.getCheckOutDate().isAfter(last)) {
                perDay.computeIfAbsent(stay.getCheckOutDate(), day -> new long[3])[1]++;
            }

            LocalDate firstNight = latest(stay.getCheckInDate(), first);
            LocalDate lastNight = earliest(stay.getCheckOutDate().minusDays(1), last);
            for (LocalDate night = firstNight; !night.isAfter(lastNight); night = night.plusDays(1)) {
                perDay.computeIfAbsent(night, day -> new long[3])[2]++;
            }
        }

        List<CalendarDay> days = new ArrayList<>();
        for (LocalDate day = first; !day.isAfter(last); day = day.plusDays(1)) {
            long[] counts = perDay.getOrDefault(day, new long[3]);
            days.add(new CalendarDay(day, counts[0], counts[1], counts[2]));
        }

        return new CalendarResponse(target.toString(), (int) dashboardRepo.countRooms(), days);
    }

    @Transactional(readOnly = true)
    public CsvReport exportOverview(LocalDate from, LocalDate to) {
        OverviewResponse overview = getOverview(from, to, Granularity.DAY);
        PeriodMetrics current = overview.current();
        PeriodMetrics previous = overview.previous();
        String nl = "\r\n";

        StringBuilder csv = new StringBuilder();
        csv.append("Hotel report,").append(overview.from()).append(" to ").append(overview.to()).append(nl);
        csv.append("Generated,").append(Instant.now()).append(nl);
        csv.append("Rooms,").append(overview.rooms()).append(nl);
        csv.append("Days,").append(overview.days()).append(nl).append(nl);

        csv.append("Metric,This period,Previous period").append(nl);
        csv.append("Occupied nights,").append(current.occupiedNights()).append(',').append(previous.occupiedNights()).append(nl);
        csv.append("Occupancy %,").append(current.occupancyRate()).append(',').append(previous.occupancyRate()).append(nl);
        csv.append("Room revenue,").append(current.roomRevenue()).append(',').append(previous.roomRevenue()).append(nl);
        csv.append("Average daily rate,").append(current.averageDailyRate()).append(',').append(previous.averageDailyRate()).append(nl);
        csv.append("Revenue per available room,").append(current.revPar()).append(',').append(previous.revPar()).append(nl).append(nl);

        MoneyStats money = overview.money();
        csv.append("Invoiced,").append(money.invoiced()).append(nl);
        csv.append("Paid invoices,").append(money.paid()).append(nl);
        csv.append("Outstanding now,").append(money.outstanding()).append(nl);
        csv.append("Deposits held now,").append(money.depositsHeld()).append(nl);
        csv.append("Refunds due now,").append(money.refundsDue()).append(nl).append(nl);

        csv.append("Date,Occupied nights,Occupancy %,Room revenue").append(nl);
        for (SeriesPoint point : overview.series()) {
            csv.append(point.periodStart()).append(',')
                    .append(point.occupiedNights()).append(',')
                    .append(point.occupancyRate()).append(',')
                    .append(point.roomRevenue()).append(nl);
        }

        return new CsvReport("hotel-report-" + overview.from() + "_to_" + overview.to() + ".csv", csv.toString());
    }

    // Helpers...

    private RoomBoard roomBoard() {
        long available = 0;
        long occupied = 0;
        long cleaning = 0;
        long maintenance = 0;

        for (RoomStatusCount row : dashboardRepo.countRoomsByStatus()) {
            switch (row.getStatus()) {
                case AVAILABLE -> available = row.getTotal();
                case OCCUPIED -> occupied = row.getTotal();
                case CLEANING -> cleaning = row.getTotal();
                case MAINTENANCE -> maintenance = row.getTotal();
            }
        }

        return new RoomBoard(available + occupied + cleaning + maintenance, available, occupied, cleaning, maintenance);
    }

    private PeriodMetrics metrics(LocalDate from, LocalDate to, int rooms, Map<LocalDate, Totals> perDay) {
        long nights = 0;
        BigDecimal revenue = BigDecimal.ZERO;

        for (LocalDate day = from; !day.isAfter(to); day = day.plusDays(1)) {
            Totals totals = perDay.get(day);
            if (totals != null) {
                nights += totals.nights;
                revenue = revenue.add(totals.revenue);
            }
        }

        long capacity = (long) rooms * (ChronoUnit.DAYS.between(from, to) + 1);

        return new PeriodMetrics(from, to, nights, money(revenue),
                percent(nights, capacity), average(revenue, nights), average(revenue, capacity));
    }

    private List<SeriesPoint> series(
            Granularity mode, LocalDate start, LocalDate end, int rooms, Map<LocalDate, Totals> perDay) {
        List<SeriesPoint> points = new ArrayList<>();

        if (mode == Granularity.DAY) {
            for (LocalDate day = start; !day.isAfter(end); day = day.plusDays(1)) {
                PeriodMetrics point = metrics(day, day, rooms, perDay);
                points.add(new SeriesPoint(day, point.occupiedNights(), point.roomRevenue(), point.occupancyRate()));
            }
            return points;
        }

        // Months: the first and last one may be partial, so each bucket is clipped to the requested range
        for (YearMonth month = YearMonth.from(start); !month.isAfter(YearMonth.from(end)); month = month.plusMonths(1)) {
            LocalDate bucketFrom = latest(month.atDay(1), start);
            LocalDate bucketTo = earliest(month.atEndOfMonth(), end);
            PeriodMetrics bucket = metrics(bucketFrom, bucketTo, rooms, perDay);
            points.add(new SeriesPoint(month.atDay(1), bucket.occupiedNights(), bucket.roomRevenue(), bucket.occupancyRate()));
        }
        return points;
    }

    private BookingStats bookingStats(
            LocalDate from, LocalDate to, LocalDate previousFrom, LocalDate previousTo) {
        long created = 0;
        long online = 0;
        long staff = 0;
        long cancelled = 0;

        for (BookingCount row : dashboardRepo.countBookingsCreated(startOf(from), startOf(to.plusDays(1)))) {
            created += row.getTotal();
            if (row.getSource() == ReservationSource.ONLINE) online += row.getTotal();
            else staff += row.getTotal();
            if (row.getStatus() == ReservationStatus.CANCELLED) cancelled += row.getTotal();
        }

        long previousCreated = 0;
        for (BookingCount row : dashboardRepo.countBookingsCreated(startOf(previousFrom), startOf(previousTo.plusDays(1)))) {
            previousCreated += row.getTotal();
        }

        return new BookingStats(created, online, staff, cancelled, percent(cancelled, created), previousCreated);
    }

    private MoneyStats moneyStats(LocalDate from, LocalDate to) {
        Instant start = startOf(from);
        Instant end = startOf(to.plusDays(1));

        return new MoneyStats(
                money(dashboardRepo.sumInvoiced(start, end)),
                money(dashboardRepo.sumInvoicedByStatus(InvoiceStatus.PAID, start, end)),
                money(dashboardRepo.sumOutstanding(InvoiceStatus.UNPAID)),
                money(dashboardRepo.sumDepositsHeld(PaymentStatus.CONFIRMED, ReservationStatus.CONFIRMED)),
                money(dashboardRepo.sumPayments(PaymentStatus.REFUND_DUE)));
    }

    // Returns the number of days in the range
    private static int validateRange(LocalDate from, LocalDate to) {
        if (from.isAfter(to)) {
            throw new ValidationException("The start date must be on or before the end date");
        }

        long days = ChronoUnit.DAYS.between(from, to) + 1;
        if (days > MAX_RANGE_DAYS) {
            throw new ValidationException("The range cannot be longer than " + MAX_RANGE_DAYS + " days");
        }
        return (int) days;
    }

    private static Instant startOf(LocalDate date) {
        return date.atStartOfDay(ZoneId.systemDefault()).toInstant();
    }

    private static LocalDate latest(LocalDate a, LocalDate b) {
        return a.isAfter(b) ? a : b;
    }

    private static LocalDate earliest(LocalDate a, LocalDate b) {
        return a.isBefore(b) ? a : b;
    }

    // A percentage with one decimal, 0.0 when there is nothing to divide by
    private static BigDecimal percent(long part, long whole) {
        if (whole == 0) return BigDecimal.ZERO.setScale(1);
        return BigDecimal.valueOf(part).multiply(HUNDRED).divide(BigDecimal.valueOf(whole), 1, RoundingMode.HALF_UP);
    }

    private static BigDecimal average(BigDecimal total, long divisor) {
        if (divisor == 0) return BigDecimal.ZERO.setScale(2);
        return total.divide(BigDecimal.valueOf(divisor), 2, RoundingMode.HALF_UP);
    }

    private static BigDecimal money(BigDecimal value) {
        return value == null ? BigDecimal.ZERO.setScale(2) : value.setScale(2, RoundingMode.HALF_UP);
    }

    private static final class Totals {
        private long nights;
        private BigDecimal revenue = BigDecimal.ZERO;

        private void add(BigDecimal pricePerNight) {
            nights++;
            revenue = revenue.add(pricePerNight);
        }
    }
}
