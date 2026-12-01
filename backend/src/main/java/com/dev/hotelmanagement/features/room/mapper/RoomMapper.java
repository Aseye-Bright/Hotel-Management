package com.dev.hotelmanagement.features.room.mapper;

import com.dev.hotelmanagement.features.room.dto.response.RoomResponse;
import com.dev.hotelmanagement.features.room.model.Room;
import org.mapstruct.*;

@Mapper(componentModel = "spring")
public interface RoomMapper {

    RoomResponse toDto(Room room);

}