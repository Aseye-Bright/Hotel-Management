package com.dev.hotelmanagement.features.audit.mapper;

import com.dev.hotelmanagement.features.audit.dto.AuditResponse;
import com.dev.hotelmanagement.features.audit.model.AuditLog;
import org.mapstruct.Mapper;

@Mapper(componentModel = "spring")
public interface AuditMapper {

    AuditResponse toDto(AuditLog auditLog);
}
