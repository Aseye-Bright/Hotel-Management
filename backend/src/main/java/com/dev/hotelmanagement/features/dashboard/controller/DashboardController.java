package com.dev.hotelmanagement.features.dashboard.controller;

import com.dev.hotelmanagement.features.dashboard.dto.response.CalendarResponse;
import com.dev.hotelmanagement.features.dashboard.dto.response.CsvReport;
import com.dev.hotelmanagement.features.dashboard.dto.response.OverviewResponse;
import com.dev.hotelmanagement.features.dashboard.dto.response.TodayResponse;
import com.dev.hotelmanagement.features.dashboard.enums.Granularity;
import com.dev.hotelmanagement.features.dashboard.service.DashboardService;
import com.dev.hotelmanagement.features.shared.dto.ApiResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import lombok.RequiredArgsConstructor;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ContentDisposition;
import org.springframework.http.HttpHeaders;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.nio.charset.StandardCharsets;
import java.time.LocalDate;
import java.time.YearMonth;

@RestController
@RequiredArgsConstructor
@RequestMapping("/api/v1/dashboard")
@Tag(name = "Dashboard", description = "Today view for staff, overview and reports for the admin")
public class DashboardController {

    private final DashboardService dashboardService;

    @GetMapping("/today")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Today at the front desk: room board, arrivals, departures, in-house guests and what needs attention.")
    public ResponseEntity<ApiResponse<TodayResponse>> getToday() {
        TodayResponse response = dashboardService.getToday();
        return ResponseEntity.ok(ApiResponse.success("Today", response));
    }

    @GetMapping("/calendar")
    @PreAuthorize("hasAnyRole('ADMIN', 'RECEPTIONIST')")
    @Operation(summary = "Booking calendar for a month (yyyy-MM, default this month): arrivals, departures and occupied rooms per day.")
    public ResponseEntity<ApiResponse<CalendarResponse>> getCalendar(
            @RequestParam(required = false) @DateTimeFormat(pattern = "yyyy-MM") YearMonth month
    ) {
        CalendarResponse response = dashboardService.getCalendar(month);
        return ResponseEntity.ok(ApiResponse.success("Booking calendar", response));
    }

    @GetMapping("/overview")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Admin overview for a date range (default: the last 30 days) with the previous period for comparison. "
            + "Nights and revenue count confirmed, checked-in and checked-out stays at their locked-in rate.")
    public ResponseEntity<ApiResponse<OverviewResponse>> getOverview(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to,
            @RequestParam(required = false) Granularity granularity
    ) {
        OverviewResponse response = dashboardService.getOverview(from, to, granularity);
        return ResponseEntity.ok(ApiResponse.success("Overview", response));
    }

    @GetMapping("/overview/export")
    @PreAuthorize("hasRole('ADMIN')")
    @Operation(summary = "Download the overview for a date range as a CSV file (one row per day).")
    public ResponseEntity<byte[]> exportOverview(
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate from,
            @RequestParam(required = false) @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate to
    ) {
        CsvReport report = dashboardService.exportOverview(from, to);

        return ResponseEntity.ok()
                .header(HttpHeaders.CONTENT_DISPOSITION,
                        ContentDisposition.attachment().filename(report.fileName()).build().toString())
                .contentType(new MediaType("text", "csv", StandardCharsets.UTF_8))
                .body(report.content().getBytes(StandardCharsets.UTF_8));
    }
}
