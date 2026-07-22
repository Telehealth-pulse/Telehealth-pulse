package com.telehealth.pulse.repository;

import com.telehealth.pulse.model.CriticalAlert;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface CriticalAlertRepository extends JpaRepository<CriticalAlert, String> {
    List<CriticalAlert> findByStatus(String status);
    List<CriticalAlert> findByAssignedDoctorId(String assignedDoctorId);
}
