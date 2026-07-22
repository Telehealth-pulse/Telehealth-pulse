package com.telehealth.pulse.dto;

import com.telehealth.pulse.model.User;
import lombok.*;

public class AuthDto {

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class LoginRequest {
        private String email;
        private String password;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class RegisterRequest {
        private String email;
        private String password;
        private String firstName;
        private String lastName;
        private String role; // 'patient', 'doctor', 'admin'
        private String phoneNumber;
        private String specialty;
        private String clinicName;
        private String licenseNumber;
        private String experience;
    }

    @Data
    @NoArgsConstructor
    @AllArgsConstructor
    @Builder
    public static class AuthResponse {
        private String token;
        private User user;
    }
}
