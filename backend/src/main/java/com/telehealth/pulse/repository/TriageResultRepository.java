package com.telehealth.pulse.repository;

import com.telehealth.pulse.model.TriageResult;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface TriageResultRepository extends JpaRepository<TriageResult, String> {
    Optional<TriageResult> findByIntakeFormId(String intakeFormId);
}
