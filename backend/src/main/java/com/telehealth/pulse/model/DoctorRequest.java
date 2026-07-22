package com.telehealth.pulse.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "doctor_requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class DoctorRequest {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "doctor_id", length = 36)
    private String doctorId;

    @Column(nullable = false)
    private String name;

    @Column(nullable = false)
    private String specialty;

    private String experience;

    @Column(nullable = false)
    private String license;

    @Builder.Default
    private String status = "Pending"; // 'Pending', 'Approved', 'Rejected'
}
