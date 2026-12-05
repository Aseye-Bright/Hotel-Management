package com.dev.hotelmanagement.features.audit.filters;

import com.dev.hotelmanagement.features.audit.enums.AuditAction;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
public class AuditLogFilter {

    private String email;
    private String fullName;
    private AuditAction action;

}
