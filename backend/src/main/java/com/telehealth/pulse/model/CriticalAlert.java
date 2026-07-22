package com.telehealth.pulse.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "critical_alerts")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CriticalAlert {

    @Id
    @Column(length = 36)
    private String id;

    @Column(name = "intake_form_id", nullable = false, length = 36)
    private String intakeFormId;

    @Column(name = "patient_name", nullable = false)
    private String patientName;

    private Integer age;

    @Column(name = "urgency_score")
    private Integer urgencyScore;

    @Column(name = "emergency_tier")
    private String emergencyTier;

    @Column(columnDefinition = "TEXT")
    private String symptoms;

    @Column(name = "vitals_summary")
    private String vitalsSummary;

    @Builder.Default
    private String status = "pending"; // 'pending', 'notified', 'assigned'

    @Column(name = "sms_sent")
    private Boolean smsSent;

    @Column(name = "sms_status")
    private String smsStatus; // 'sent', 'delivered', 'failed'

    @Column(name = "assigned_doctor_id", length = 36)
    private String assignedDoctorId;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @PrePersist
    protected void onCreate() {
        if (id == null) {
            id = java.util.UUID.randomUUID().toString();
        }
        createdAt = LocalDateTime.now();
    }
}
