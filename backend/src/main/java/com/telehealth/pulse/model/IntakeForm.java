package com.telehealth.pulse.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "intake_forms")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IntakeForm {

    @Id
    @Column(length = 36)
    private String id;

    @Column(name = "patient_id", length = 36)
    private String patientId;

    @Column(name = "patient_name", nullable = false)
    private String patientName;

    @Column(nullable = false)
    private Integer age;

    @Column(nullable = false)
    private String gender;

    @Column(name = "phone_number")
    private String phoneNumber;

    @Column(name = "medical_history", columnDefinition = "TEXT")
    private String medicalHistory;

    @Column(columnDefinition = "TEXT", nullable = false)
    private String symptoms;

    private String duration;

    @OneToOne(cascade = CascadeType.ALL)
    @JoinColumn(name = "vitals_id", referencedColumnName = "id")
    private Vitals vitals;

    @Column(name = "voice_url", length = 500)
    private String voiceUrl;

    @Builder.Default
    private String status = "pending"; // 'draft', 'pending', 'reviewed', 'critical'

    @Column(name = "triage_result_id", length = 36)
    private String triageResultId;

    @ElementCollection
    @CollectionTable(name = "intake_attachments", joinColumns = @JoinColumn(name = "intake_form_id"))
    @Column(name = "file_url", length = 500)
    private List<String> attachments;

    @Column(name = "created_at", updatable = false)
    private LocalDateTime createdAt;

    @Column(name = "updated_at")
    private LocalDateTime updatedAt;

    @PrePersist
    protected void onCreate() {
        if (id == null) {
            id = java.util.UUID.randomUUID().toString();
        }
        createdAt = LocalDateTime.now();
        updatedAt = LocalDateTime.now();
    }

    @PreUpdate
    protected void onUpdate() {
        updatedAt = LocalDateTime.now();
    }
}
