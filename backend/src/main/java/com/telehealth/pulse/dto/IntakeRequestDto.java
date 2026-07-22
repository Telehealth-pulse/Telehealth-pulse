package com.telehealth.pulse.dto;

import com.telehealth.pulse.model.Vitals;
import lombok.*;
import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class IntakeRequestDto {
    private String patientId;
    private String patientName;
    private Integer age;
    private String gender;
    private String phoneNumber;
    private String medicalHistory;
    private String symptoms;
    private String duration;
    private Vitals vitals;
    private List<String> attachments;
    private String voiceUrl;
}
