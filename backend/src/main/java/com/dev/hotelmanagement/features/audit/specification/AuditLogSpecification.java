package com.dev.hotelmanagement.features.audit.specification;

import com.dev.hotelmanagement.features.audit.filters.AuditLogFilter;
import com.dev.hotelmanagement.features.audit.model.AuditLog;
import org.springframework.data.jpa.domain.Specification;

public class AuditLogSpecification {

    public static Specification<AuditLog> withFilter(AuditLogFilter filter){

        Specification<AuditLog> spec = Specification.unrestricted();

        if (filter.getEmail() != null){
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("email"), filter.getEmail()));
        }

        if (filter.getFullName() != null){
            String name = "%" + filter.getFullName().toLowerCase() + "%";
            spec = spec.and((root, query, cb) ->
                    cb.like(cb.lower(root.get("fullName")), name));
        }

        if (filter.getAction() != null){
            spec = spec.and((root, query, cb) ->
                    cb.equal(root.get("action"), filter.getAction()));
        }

        return spec;
    }
}
