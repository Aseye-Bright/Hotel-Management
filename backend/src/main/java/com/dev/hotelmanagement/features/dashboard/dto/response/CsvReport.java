package com.dev.hotelmanagement.features.dashboard.dto.response;

public record CsvReport(
        String fileName,
        String content
) {
}
