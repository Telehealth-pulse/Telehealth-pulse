package com.telehealth.pulse.controller;

import com.telehealth.pulse.model.IntakeForm;
import com.telehealth.pulse.model.TriageResult;
import com.telehealth.pulse.repository.IntakeFormRepository;
import com.telehealth.pulse.repository.TriageResultRepository;
import com.telehealth.pulse.service.AiOrchestratorService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/triage")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class TriageController {

    private final AiOrchestratorService aiOrchestratorService;
    private final TriageResultRepository triageResultRepository;
    private final IntakeFormRepository intakeFormRepository;

    @PostMapping("/evaluate/{intakeFormId}")
    public ResponseEntity<TriageResult> evaluateTriage(@PathVariable String intakeFormId) {
        IntakeForm intakeForm = intakeFormRepository.findById(intakeFormId)
                .orElseThrow(() -> new RuntimeException("Intake form not found: " + intakeFormId));

        TriageResult result = aiOrchestratorService.evaluateIntakeForm(intakeForm);
        return ResponseEntity.ok(result);
    }

    @GetMapping("/result/{intakeFormId}")
    public ResponseEntity<TriageResult> getTriageResultByIntakeForm(@PathVariable String intakeFormId) {
        return triageResultRepository.findByIntakeFormId(intakeFormId)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }

    @GetMapping("/{id}")
    public ResponseEntity<TriageResult> getTriageResultById(@PathVariable String id) {
        return triageResultRepository.findById(id)
                .map(ResponseEntity::ok)
                .orElseGet(() -> ResponseEntity.notFound().build());
    }
}
