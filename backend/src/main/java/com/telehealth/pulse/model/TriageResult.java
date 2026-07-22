package com.telehealth.pulse.model;

import jakarta.persistence.*;
import lombok.*;
import java.time.LocalDateTime;
import java.util.List;

@Entity
@Table(name = "triage_results")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class TriageResult {

    @Id
    @Column(length = 36)
    private String id;

    @Column(name = "intake_form_id", nullable = false, length = 36)
    private String intakeFormId;

    @Column(name = "urgency_score", nullable = false)
    private Integer urgencyScore; // 0 - 100

    @Column(nullable = false)
    private String severity; // 'low', 'medium', 'high', 'critical'

    @Column(name = "emergency_tier")
    private String emergencyTier;

    @Column(name = "suggested_action", columnDefinition = "TEXT")
    private String suggestedAction;

    @OneToMany(cascade = CascadeType.ALL, fetch = FetchType.LAZY)
    @JoinColumn(name = "triage_result_id")
    private List<HistoricalCaseMatch> matchingCases;

    @ElementCollection
    @CollectionTable(name = "triage_recommended_steps", joinColumns = @JoinColumn(name = "triage_result_id"))
    @Column(name = "step")
    private List<String> recommendedNextSteps;

    @ElementCollection
    @CollectionTable(name = "triage_risk_indicators", joinColumns = @JoinColumn(name = "triage_result_id"))
    @Column(name = "indicator")
    private List<String> riskIndicators;

    @Column(name = "confidence_score")
    private Integer confidenceScore;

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
