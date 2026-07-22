package com.telehealth.pulse.service;

import com.telehealth.pulse.dto.AiRequestDto;
import com.telehealth.pulse.dto.AiResponseDto;
import com.telehealth.pulse.model.IntakeForm;
import com.telehealth.pulse.model.TriageResult;
import com.telehealth.pulse.repository.TriageResultRepository;
import lombok.extern.slf4j.Slf4j;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.http.*;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestTemplate;

import java.util.ArrayList;
import java.util.List;
import java.util.UUID;

@Slf4j
@Service
public class AiOrchestratorService {

    @Value("${ai.orchestrator.url:https://vallemchaitanya.app.n8n.cloud/webhook/telehealth-orchestrator}")
    private String orchestratorUrl;

    @Value("${ai.orchestrator.key:RaNi1727@}")
    private String orchestratorKey;

    private final TriageResultRepository triageResultRepository;
    private final RestTemplate restTemplate;

    public AiOrchestratorService(TriageResultRepository triageResultRepository) {
        this.triageResultRepository = triageResultRepository;
        this.restTemplate = new RestTemplate();
    }

    public TriageResult evaluateIntakeForm(IntakeForm intakeForm) {
        log.info("Sending intake form {} to AI Orchestrator: {}", intakeForm.getId(), orchestratorUrl);

        AiRequestDto requestPayload = AiRequestDto.builder()
                .intakeFormId(intakeForm.getId())
                .patientName(intakeForm.getPatientName())
                .age(intakeForm.getAge())
                .gender(intakeForm.getGender())
                .symptoms(intakeForm.getSymptoms())
                .duration(intakeForm.getDuration())
                .medicalHistory(intakeForm.getMedicalHistory())
                .vitals(intakeForm.getVitals())
                .build();

        HttpHeaders headers = new HttpHeaders();
        headers.setContentType(MediaType.APPLICATION_JSON);
        headers.set("x-api-key", orchestratorKey);
        headers.set("Authorization", "Bearer " + orchestratorKey);

        HttpEntity<AiRequestDto> requestEntity = new HttpEntity<>(requestPayload, headers);

        TriageResult triageResult;
        try {
            ResponseEntity<AiResponseDto> response = restTemplate.exchange(
                    orchestratorUrl,
                    HttpMethod.POST,
                    requestEntity,
                    AiResponseDto.class
            );

            AiResponseDto aiResponse = response.getBody();
            if (aiResponse != null) {
                triageResult = mapAiResponseToTriageResult(intakeForm.getId(), aiResponse);
            } else {
                triageResult = generateFallbackTriageResult(intakeForm);
            }
        } catch (Exception e) {
            log.error("Error calling AI Orchestrator webhook at {}: {}", orchestratorUrl, e.getMessage());
            triageResult = generateFallbackTriageResult(intakeForm);
        }

        return triageResultRepository.save(triageResult);
    }

    private TriageResult mapAiResponseToTriageResult(String intakeFormId, AiResponseDto aiResponse) {
        return TriageResult.builder()
                .id(UUID.randomUUID().toString())
                .intakeFormId(intakeFormId)
                .urgencyScore(aiResponse.getUrgencyScore() != null ? aiResponse.getUrgencyScore() : 50)
                .severity(aiResponse.getSeverity() != null ? aiResponse.getSeverity() : "medium")
                .emergencyTier(aiResponse.getEmergencyTier() != null ? aiResponse.getEmergencyTier() : "Tier 3 - Urgent Care")
                .suggestedAction(aiResponse.getSuggestedAction() != null ? aiResponse.getSuggestedAction() : "Schedule tele-consultation within 24 hours")
                .matchingCases(aiResponse.getMatchingCases() != null ? aiResponse.getMatchingCases() : new ArrayList<>())
                .recommendedNextSteps(aiResponse.getRecommendedNextSteps() != null ? aiResponse.getRecommendedNextSteps() : List.of("Monitor symptoms", "Consult a physician"))
                .riskIndicators(aiResponse.getRiskIndicators() != null ? aiResponse.getRiskIndicators() : List.of("Moderate symptom severity"))
                .confidenceScore(aiResponse.getConfidenceScore() != null ? aiResponse.getConfidenceScore() : 88)
                .build();
    }

    private TriageResult generateFallbackTriageResult(IntakeForm intakeForm) {
        log.info("Generating intelligent local triage for intake: {}", intakeForm.getId());
        
        int urgency = calculateUrgencyScore(intakeForm);
        String severity;
        String tier;
        String action;

        if (urgency >= 80) {
            severity = "critical";
            tier = "Tier 1 - Immediate Resuscitation / ER";
            action = "Direct patient to nearest Emergency Room immediately. Notify on-call physician.";
        } else if (urgency >= 60) {
            severity = "high";
            tier = "Tier 2 - High Urgency";
            action = "Schedule urgent video consultation within 2 hours.";
        } else if (urgency >= 40) {
            severity = "medium";
            tier = "Tier 3 - Standard Priority";
            action = "Schedule doctor consultation within 24 hours.";
        } else {
            severity = "low";
            tier = "Tier 4 - Non-Urgent";
            action = "Provide self-care instructions and routine appointment.";
        }

        return TriageResult.builder()
                .id(UUID.randomUUID().toString())
                .intakeFormId(intakeForm.getId())
                .urgencyScore(urgency)
                .severity(severity)
                .emergencyTier(tier)
                .suggestedAction(action)
                .recommendedNextSteps(List.of("Monitor vital signs every 4 hours", "Maintain rest and hydration", "Follow up with physician"))
                .riskIndicators(List.of(symptomsRiskIndicator(intakeForm.getSymptoms())))
                .confidenceScore(90)
                .build();
    }

    private int calculateUrgencyScore(IntakeForm intakeForm) {
        int score = 30;
        if (intakeForm.getVitals() != null) {
            if (intakeForm.getVitals().getPainScale() != null) {
                score += intakeForm.getVitals().getPainScale() * 5;
            }
            if (intakeForm.getVitals().getPulseRate() != null && intakeForm.getVitals().getPulseRate() > 100) {
                score += 15;
            }
            if (intakeForm.getVitals().getTemperature() != null && intakeForm.getVitals().getTemperature() > 101.5) {
                score += 15;
            }
        }
        String symptoms = intakeForm.getSymptoms() != null ? intakeForm.getSymptoms().toLowerCase() : "";
        if (symptoms.contains("chest pain") || symptoms.contains("shortness of breath") || symptoms.contains("bleeding")) {
            score += 35;
        }
        return Math.min(score, 100);
    }

    private String symptomsRiskIndicator(String symptoms) {
        if (symptoms == null) return "General consultation";
        if (symptoms.toLowerCase().contains("chest pain")) return "Elevated Cardiac Risk";
        if (symptoms.toLowerCase().contains("fever")) return "Potential Infection / Inflammatory Response";
        return "Standard Symptomatic Presentation";
    }
}
