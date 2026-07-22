package com.telehealth.pulse.dto;

import com.telehealth.pulse.model.Vitals;
import lombok.*;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class AiRequestDto {
    private String intakeFormId;
    private String patientName;
    private Integer age;
    private String gender;
    private String symptoms;
    private String duration;
    private String medicalHistory;
    private Vitals vitals;
}
