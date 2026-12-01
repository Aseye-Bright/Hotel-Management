package com.dev.hotelmanagement.features.auth.config.userservice;

import com.dev.hotelmanagement.features.shared.dto.UserPrincipal;
import com.dev.hotelmanagement.features.user.model.User;
import com.dev.hotelmanagement.features.user.repo.UserRepo;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.security.core.userdetails.UsernameNotFoundException;
import org.springframework.transaction.annotation.Transactional;

@Service
@RequiredArgsConstructor
@Transactional(readOnly = true)
public class CustomUserDetailsService implements UserDetailsService {

    private final UserRepo userRepo;

    @Override
    public UserDetails loadUserByUsername(String username) throws UsernameNotFoundException {
        User user = userRepo.findByEmail(username).orElseThrow(() ->
                new UsernameNotFoundException("User not found"));
        return UserPrincipal.fromDatabase(user);
    }

}
