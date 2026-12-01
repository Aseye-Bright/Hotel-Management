package com.dev.hotelmanagement.features.staff.mapper;

import com.dev.hotelmanagement.features.staff.dto.response.StaffResponse;
import com.dev.hotelmanagement.features.user.model.User;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface StaffMapper {

    @Mapping(target = "hasPassword", expression = "java(user.getPassword() != null)")
    StaffResponse toDto(User user);

}
