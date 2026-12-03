package com.dev.hotelmanagement.features.guest.mapper;

import com.dev.hotelmanagement.features.guest.dto.request.CreateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.request.UpdateGuestRequest;
import com.dev.hotelmanagement.features.guest.dto.response.GuestResponse;
import com.dev.hotelmanagement.features.guest.model.Guest;
import org.mapstruct.*;

import java.util.Locale;

@Mapper(componentModel = "spring")
public interface GuestMapper {


    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "deletedAt", ignore = true)
    @Mapping(target = "userId", ignore = true)
    @Mapping(target = "firstName", qualifiedByName = "trim")
    @Mapping(target = "lastName", qualifiedByName = "trim")
    @Mapping(target = "phone", qualifiedByName = "trim")
    @Mapping(target = "email", qualifiedByName = "normalizeEmail")
    @Mapping(target = "idNumber", qualifiedByName = "normalizeId")
    Guest toEntity(CreateGuestRequest request);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "deletedAt", ignore = true)
    @Mapping(target = "userId", ignore = true)
    @Mapping(target = "firstName", qualifiedByName = "trim")
    @Mapping(target = "lastName", qualifiedByName = "trim")
    @Mapping(target = "phone", qualifiedByName = "trim")
    @Mapping(target = "email", qualifiedByName = "normalizeEmail")
    @Mapping(target = "idNumber", qualifiedByName = "normalizeId")
    @BeanMapping(nullValuePropertyMappingStrategy = NullValuePropertyMappingStrategy.IGNORE)
    void updateEntity(UpdateGuestRequest request, @MappingTarget Guest guest);

    @Named("trim")
    default String trim(String value) {
        return value == null ? null : value.trim();
    }

    @Named("normalizeEmail")
    default String normalizeEmail(String email) {
        return email == null || email.isBlank() ? null : email.trim().toLowerCase(Locale.ROOT);
    }

    @Named("normalizeId")
    default String normalizeId(String idNumber) {
        return idNumber == null ? null : idNumber.trim().toUpperCase(Locale.ROOT);
    }

    GuestResponse toDto(Guest guest);
}
