package com.telehealth.pulse.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDate;
import java.util.List;

@Entity
@Table(name = "medical_history_items")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MedicalHistoryItem {

    @Id
    @Column(length = 36)
    private String id;

    @Column(name = "patient_id", nullable = false, length = 36)
    private String patientId;

    @Column(nullable = false)
    private LocalDate date;

    @Column(nullable = false)
    private String type; // 'visit', 'intake', 'prescription', 'report'

    @Column(nullable = false)
    private String title;

    @Column(columnDefinition = "TEXT")
    private String description;

    @Column(name = "doctor_name")
    private String doctorName;

    @Column(columnDefinition = "TEXT")
    private String notes;

    @ElementCollection
    @CollectionTable(name = "medical_history_attachments", joinColumns = @JoinColumn(name = "medical_history_item_id"))
    @Column(name = "attachment_url", length = 500)
    private List<String> attachments;

    @PrePersist
    protected void onCreate() {
        if (id == null) {
            id = java.util.UUID.randomUUID().toString();
        }
    }
}
