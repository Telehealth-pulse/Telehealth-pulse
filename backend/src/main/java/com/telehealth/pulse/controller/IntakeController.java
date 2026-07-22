package com.telehealth.pulse.controller;

import com.telehealth.pulse.dto.IntakeRequestDto;
import com.telehealth.pulse.model.IntakeForm;
import com.telehealth.pulse.service.IntakeService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/intake")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class IntakeController {

    private final IntakeService intakeService;

    @PostMapping
    public ResponseEntity<IntakeForm> submitIntakeForm(@RequestBody IntakeRequestDto requestDto) {
        IntakeForm intakeForm = intakeService.submitIntakeForm(requestDto);
        return ResponseEntity.ok(intakeForm);
    }

    @GetMapping("/{id}")
    public ResponseEntity<IntakeForm> getIntakeForm(@PathVariable String id) {
        return ResponseEntity.ok(intakeService.getIntakeForm(id));
    }

    @GetMapping("/patient/{patientId}")
    public ResponseEntity<List<IntakeForm>> getPatientIntakeForms(@PathVariable String patientId) {
        return ResponseEntity.ok(intakeService.getPatientIntakeForms(patientId));
    }
}
