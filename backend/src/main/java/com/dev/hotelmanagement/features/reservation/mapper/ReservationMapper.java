package com.dev.hotelmanagement.features.reservation.mapper;

import com.dev.hotelmanagement.features.guest.model.Guest;
import com.dev.hotelmanagement.features.reservation.dto.response.ReservationResponse;
import com.dev.hotelmanagement.features.reservation.model.Reservation;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.Named;

import java.math.BigDecimal;
import java.time.temporal.ChronoUnit;

@Mapper(componentModel = "spring")
public interface ReservationMapper {

    @Mapping(target = "guestId", source = "guest.id")
    @Mapping(target = "guestName", expression = "java(guestName(reservation.getGuest()))")
    @Mapping(target = "roomId", source = "room.id")
    @Mapping(target = "roomNumber", source = "room.roomNumber")
    @Mapping(target = "nights", expression = "java(nights(reservation))")
    @Mapping(target = "totalAmount", expression = "java(totalAmount(reservation))")
    ReservationResponse toDto(Reservation reservation);

    @Named("guestName")
    default String guestName(Guest guest) {
        return guest.getFirstName() + " " + guest.getLastName();
    }

    @Named("nights")
    default int nights(Reservation reservation) {
        return (int) ChronoUnit.DAYS.between(reservation.getCheckInDate(), reservation.getCheckOutDate());
    }

    @Named("totalAmount")
    default BigDecimal totalAmount(Reservation reservation) {
        return reservation.getPricePerNight().multiply(BigDecimal.valueOf(nights(reservation)));
    }
}
