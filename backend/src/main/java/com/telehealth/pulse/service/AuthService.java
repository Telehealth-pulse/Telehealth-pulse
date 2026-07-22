package com.telehealth.pulse.service;

import com.telehealth.pulse.dto.AuthDto;
import com.telehealth.pulse.model.User;
import com.telehealth.pulse.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.UUID;

@Service
@RequiredArgsConstructor
public class AuthService {

    private final UserRepository userRepository;

    public AuthDto.AuthResponse register(AuthDto.RegisterRequest request) {
        if (userRepository.findByEmail(request.getEmail()).isPresent()) {
            throw new RuntimeException("User with email " + request.getEmail() + " already exists!");
        }

        User user = User.builder()
                .id(UUID.randomUUID().toString())
                .email(request.getEmail())
                .password(request.getPassword()) // In production, hash password
                .firstName(request.getFirstName())
                .lastName(request.getLastName())
                .role(request.getRole() != null ? request.getRole() : "patient")
                .phoneNumber(request.getPhoneNumber())
                .specialty(request.getSpecialty())
                .clinicName(request.getClinicName())
                .licenseNumber(request.getLicenseNumber())
                .experience(request.getExperience())
                .status("Active")
                .build();

        User savedUser = userRepository.save(user);
        String mockToken = "jwt-token-" + UUID.randomUUID().toString();

        return AuthDto.AuthResponse.builder()
                .token(mockToken)
                .user(savedUser)
                .build();
    }

    public AuthDto.AuthResponse login(AuthDto.LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new RuntimeException("Invalid email or password"));

        if (!user.getPassword().equals(request.getPassword())) {
            throw new RuntimeException("Invalid email or password");
        }

        String mockToken = "jwt-token-" + UUID.randomUUID().toString();

        return AuthDto.AuthResponse.builder()
                .token(mockToken)
                .user(user)
                .build();
    }
}
