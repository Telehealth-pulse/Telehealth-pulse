package com.telehealth.pulse.repository;

import com.telehealth.pulse.model.IntakeForm;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface IntakeFormRepository extends JpaRepository<IntakeForm, String> {
    List<IntakeForm> findByPatientId(String patientId);
    List<IntakeForm> findByStatus(String status);
}
