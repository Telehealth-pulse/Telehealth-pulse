package com.telehealth.pulse.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;

@Entity
@Table(name = "patient_review_requests")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class PatientReviewRequest {

    @Id
    @Column(length = 36)
    private String id;

    @ManyToOne
    @JoinColumn(name = "intake_form_id", nullable = false)
    private IntakeForm intakeForm;

    @ManyToOne
    @JoinColumn(name = "triage_result_id")
    private TriageResult triageResult;

    @Column(name = "doctor_id", length = 36)
    private String doctorId;

    @Column(name = "doctor_notes", columnDefinition = "TEXT")
    private String doctorNotes;

    @Column(columnDefinition = "TEXT")
    private String prescription;

    @Builder.Default
    private String status = "pending"; // 'pending', 'approved', 'rejected', 'scheduled'

    @Column(name = "reviewed_at")
    private LocalDateTime reviewedAt;

    @PrePersist
    protected void onCreate() {
        if (id == null) {
            id = java.util.UUID.randomUUID().toString();
        }
    }
}
