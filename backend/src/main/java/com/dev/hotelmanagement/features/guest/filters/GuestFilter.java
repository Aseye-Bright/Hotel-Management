package com.dev.hotelmanagement.features.guest.filters;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
@Builder
@AllArgsConstructor
public class GuestFilter {

    private String name;
    private String phone;
    private String email;
    private String idNumber;
}
