package com.dev.hotelmanagement.features.billing.mapper;

import com.dev.hotelmanagement.features.billing.dto.response.InvoiceResponse;
import com.dev.hotelmanagement.features.billing.model.Invoice;
import org.mapstruct.Mapper;
import org.mapstruct.Mapping;

@Mapper(componentModel = "spring")
public interface InvoiceMapper {

    @Mapping(target = "reservationId", source = "reservation.id")
    InvoiceResponse toDto(Invoice invoice);
}
