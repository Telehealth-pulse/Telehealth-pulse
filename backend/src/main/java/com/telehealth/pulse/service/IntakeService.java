package com.telehealth.pulse.service;

import com.telehealth.pulse.dto.IntakeRequestDto;
import com.telehealth.pulse.model.CriticalAlert;
import com.telehealth.pulse.model.IntakeForm;
import com.telehealth.pulse.model.TriageResult;
import com.telehealth.pulse.repository.CriticalAlertRepository;
import com.telehealth.pulse.repository.IntakeFormRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.UUID;

@Slf4j
@Service
@RequiredArgsConstructor
public class IntakeService {

    private final IntakeFormRepository intakeFormRepository;
    private final AiOrchestratorService aiOrchestratorService;
    private final CriticalAlertRepository criticalAlertRepository;

    @Transactional
    public IntakeForm submitIntakeForm(IntakeRequestDto requestDto) {
        IntakeForm intakeForm = IntakeForm.builder()
                .id(UUID.randomUUID().toString())
                .patientId(requestDto.getPatientId())
                .patientName(requestDto.getPatientName())
                .age(requestDto.getAge())
                .gender(requestDto.getGender())
                .phoneNumber(requestDto.getPhoneNumber())
                .medicalHistory(requestDto.getMedicalHistory())
                .symptoms(requestDto.getSymptoms())
                .duration(requestDto.getDuration())
                .vitals(requestDto.getVitals())
                .attachments(requestDto.getAttachments())
                .voiceUrl(requestDto.getVoiceUrl())
                .status("pending")
                .build();

        IntakeForm savedForm = intakeFormRepository.save(intakeForm);

        // Execute AI Triage Evaluation via n8n webhook
        TriageResult triageResult = aiOrchestratorService.evaluateIntakeForm(savedForm);
        savedForm.setTriageResultId(triageResult.getId());
        
        if ("critical".equalsIgnoreCase(triageResult.getSeverity()) || triageResult.getUrgencyScore() >= 75) {
            savedForm.setStatus("critical");
            createCriticalAlert(savedForm, triageResult);
        }

        return intakeFormRepository.save(savedForm);
    }

    public IntakeForm getIntakeForm(String id) {
        return intakeFormRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Intake form not found with id: " + id));
    }

    public List<IntakeForm> getPatientIntakeForms(String patientId) {
        return intakeFormRepository.findByPatientId(patientId);
    }

    private void createCriticalAlert(IntakeForm form, TriageResult triageResult) {
        String vitalsSummary = form.getVitals() != null ? 
            String.format("Temp: %.1f°F, BP: %d/%d, Pulse: %d", 
                form.getVitals().getTemperature(), 
                form.getVitals().getBloodPressureSys(), 
                form.getVitals().getBloodPressureDias(), 
                form.getVitals().getPulseRate()) : "N/A";

        CriticalAlert alert = CriticalAlert.builder()
                .id(UUID.randomUUID().toString())
                .intakeFormId(form.getId())
                .patientName(form.getPatientName())
                .age(form.getAge())
                .urgencyScore(triageResult.getUrgencyScore())
                .emergencyTier(triageResult.getEmergencyTier())
                .symptoms(form.getSymptoms())
                .vitalsSummary(vitalsSummary)
                .status("pending")
                .smsSent(true)
                .smsStatus("sent")
                .build();

        criticalAlertRepository.save(alert);
        log.info("Critical alert created for patient {}", form.getPatientName());
    }
}
