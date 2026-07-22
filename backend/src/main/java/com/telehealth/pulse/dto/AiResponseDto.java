package com.telehealth.pulse.dto;

import com.telehealth.pulse.model.HistoricalCaseMatch;
import lombok.*;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AiResponseDto {
    private Integer urgencyScore;
    private String severity;
    private String emergencyTier;
    private String suggestedAction;
    private List<HistoricalCaseMatch> matchingCases;
    private List<String> recommendedNextSteps;
    private List<String> riskIndicators;
    private Integer confidenceScore;
}
