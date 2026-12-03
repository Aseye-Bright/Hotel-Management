package com.dev.hotelmanagement.features.settings.mapper;

import com.dev.hotelmanagement.features.settings.dto.request.UpdateSettingsRequest;
import com.dev.hotelmanagement.features.settings.dto.response.SettingsResponse;
import com.dev.hotelmanagement.features.settings.model.HotelSettings;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;
import org.mapstruct.MappingTarget;
import org.mapstruct.Named;

@Mapper(componentModel = "spring")
public interface SettingsMapper {

    SettingsResponse toDto(HotelSettings settings);

    @Mapping(target = "id", ignore = true)
    @Mapping(target = "createdAt", ignore = true)
    @Mapping(target = "updatedAt", ignore = true)
    @Mapping(target = "singleton", ignore = true)
    @Mapping(target = "momoNumber", qualifiedByName = "trim")
    @Mapping(target = "momoAccountName", qualifiedByName = "trim")
    void updateEntity(UpdateSettingsRequest request, @MappingTarget HotelSettings settings);

    @Named("trim")
    default String trim(String value) {
        return value == null ? null : value.trim();
    }
}
