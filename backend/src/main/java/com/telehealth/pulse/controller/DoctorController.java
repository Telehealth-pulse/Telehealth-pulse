package com.telehealth.pulse.controller;

import com.telehealth.pulse.model.Appointment;
import com.telehealth.pulse.model.CriticalAlert;
import com.telehealth.pulse.model.PatientReviewRequest;
import com.telehealth.pulse.repository.AppointmentRepository;
import com.telehealth.pulse.repository.CriticalAlertRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/doctor")
@RequiredArgsConstructor
@CrossOrigin(origins = "*")
public class DoctorController {

    private final CriticalAlertRepository criticalAlertRepository;
    private final AppointmentRepository appointmentRepository;

    @GetMapping("/critical-alerts")
    public ResponseEntity<List<CriticalAlert>> getCriticalAlerts() {
        return ResponseEntity.ok(criticalAlertRepository.findAll());
    }

    @GetMapping("/appointments/{doctorId}")
    public ResponseEntity<List<Appointment>> getDoctorAppointments(@PathVariable String doctorId) {
        return ResponseEntity.ok(appointmentRepository.findByDoctorId(doctorId));
    }
}
