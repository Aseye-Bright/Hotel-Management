package com.dev.hotelmanagement.features.guest.mapper;

import com.dev.hotelmanagement.features.guest.dto.request.CreateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.response.GuestResponse;
import com.dev.hotelmanagement.features.guest.model.Guest;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface GuestMapper {

    Guest toEntity(CreateGuestRequest request);

    GuestResponse toDto(Guest guest);
}
