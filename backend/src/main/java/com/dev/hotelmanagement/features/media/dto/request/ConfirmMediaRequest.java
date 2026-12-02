package com.dev.hotelmanagement.features.media.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

public record ConfirmMediaRequest(

        @NotBlank(message = "Public id is required")
        @Size(max = 255, message = "Public id must be at most 255 characters")
        String publicId
) {
}
