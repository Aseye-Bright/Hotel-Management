package com.dev.hotelmanagement.features.payment.mapper;

import com.dev.hotelmanagement.features.guest.model.Guest;
import com.dev.hotelmanagement.features.payment.dto.response.PaymentResponse;
import com.dev.hotelmanagement.features.payment.model.Payment;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

@Mapper(componentModel = "spring")
public interface PaymentMapper {

    @Mapping(target = "reservationId", source = "reservation.id")
    @Mapping(target = "bookingCode", source = "reservation.bookingCode")
    @Mapping(target = "guestName", expression = "java(guestName(payment))")
    PaymentResponse toDto(Payment payment);

    @Named("guestName")
    default String guestName(Payment payment) {
        Guest guest = payment.getReservation().getGuest();
        return guest.getFirstName() + " " + guest.getLastName();
    }
}
