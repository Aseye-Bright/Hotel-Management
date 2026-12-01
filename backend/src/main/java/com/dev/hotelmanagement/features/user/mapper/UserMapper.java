package com.dev.hotelmanagement.features.user.mapper;

import com.dev.hotelmanagement.features.user.dto.response.UserDetailedResponse;
import com.dev.hotelmanagement.features.user.dto.response.UserResponse;
import com.dev.hotelmanagement.features.user.model.User;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface UserMapper {

    UserResponse toDto(User user);

    @Mapping(target = "hasPassword", expression = "java(user.getPassword() != null)")
    UserDetailedResponse toDetailedDto(User user);

}
