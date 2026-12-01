package com.dev.hotelmanagement.features.shared.exceptions.custom;

import com.dev.hotelmanagement.features.shared.exceptions.AppException;
import org.springframework.http.HttpStatus;

public class AlreadyExistException extends AppException {
    public AlreadyExistException(String message) {
        super(message, HttpStatus.CONFLICT);
    }
}
