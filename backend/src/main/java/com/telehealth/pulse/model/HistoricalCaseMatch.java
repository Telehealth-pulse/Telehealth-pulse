package com.telehealth.pulse.model;

import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "historical_case_matches")
@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class HistoricalCaseMatch {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(name = "triage_result_id", length = 36)
    private String triageResultId;

    @Column(name = "case_id")
    private String caseId;

    @Column(columnDefinition = "TEXT")
    private String symptoms;

    @Column(columnDefinition = "TEXT")
    private String diagnosis;

    @Column(columnDefinition = "TEXT")
    private String treatment;

    private Integer similarity;
}
