package com.dev.hotelmanagement.features.guest.dto.request;

import com.dev.hotelmanagement.features.guest.enums.GuestIdType;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

public record CreateGuestRequest(

        @NotBlank(message = "First name is required")
        @Size(max = 100, message = "First name must be at most 100 characters")
        String firstName,

        @NotBlank(message = "Last name is required")
        @Size(max = 100, message = "Last name must be at most 100 characters")
        String lastName,

        @NotBlank(message = "Phone is required")
        @Pattern(regexp = "^[+0-9()\\-\\s]{7,20}$", message = "Phone must be 7 to 20 characters: digits, spaces, +, - or ()")
        String phone,

        @Email(message = "Email is not valid")
        @Size(max = 150, message = "Email must be at most 150 characters")
        String email,

        @NotNull(message = "ID type is required")
        GuestIdType idType,

        @NotBlank(message = "ID number is required")
        @Size(max = 50, message = "ID number must be at most 50 characters")
        String idNumber
) {
}
