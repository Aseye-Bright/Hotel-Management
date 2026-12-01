package com.dev.hotelmanagement.features.shared.exceptions.custom;

import com.dev.hotelmanagement.features.shared.exceptions.AppException;
import org.springframework.http.HttpStatus;

public class AuthenticationException extends AppException {
    public AuthenticationException(String message) {
        super(message, HttpStatus.UNAUTHORIZED);
    }
}
