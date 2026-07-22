package com.telehealth.pulse.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "vitals")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Vitals {

    @Id
    @Column(length = 36)
    private String id;

    private Double temperature;

    @Column(name = "blood_pressure_sys")
    private Integer bloodPressureSys;

    @Column(name = "blood_pressure_dias")
    private Integer bloodPressureDias;

    @Column(name = "pulse_rate")
    private Integer pulseRate;

    @Column(name = "pain_scale")
    private Integer painScale;

    private String severity; // 'low', 'medium', 'high', 'critical'

    @PrePersist
    protected void onCreate() {
        if (id == null) {
            id = java.util.UUID.randomUUID().toString();
        }
    }
}
