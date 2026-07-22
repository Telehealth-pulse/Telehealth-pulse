import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

interface TriageMetric {
  label: string;
  value: string;
  description: string;
  type: 'risk' | 'confidence' | 'urgency';
}

@Component({
  selector: 'app-triage-result',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink
  ],
  templateUrl: './triage-result.html',
  styleUrls: ['./triage-result.scss']
})
export class TriageResult {

  patientName = 'Krishna';

  assessmentId = 'THP-2026-0719';

  assessmentTime = 'Today, 6:42 PM';

  risk = 'High';

  confidence = 94;

  urgencyScore = 82;

  emergencyTier = 'Priority Medical Review';

  recommendation =
    'Your reported symptoms may require prompt medical evaluation. We recommend consulting a qualified healthcare professional as soon as possible.';

  aiInsight =
    'The combination of chest discomfort, shortness of breath and elevated temperature indicates that further clinical assessment may be necessary. This AI assessment is intended to support, not replace, professional medical advice.';

  symptoms: string[] = [
    'Chest Pain',
    'Shortness of Breath',
    'High Fever'
  ];

  riskIndicators: string[] = [
    'Persistent chest discomfort',
    'Difficulty breathing',
    'Elevated body temperature'
  ];

  recommendedNextSteps: string[] = [
    'Consult a physician as soon as possible',
    'Monitor your symptoms and vital signs',
    'Avoid strenuous physical activity until evaluated',
    'Seek urgent medical care if symptoms become severe'
  ];

  metrics: TriageMetric[] = [
    {
      label: 'Risk Level',
      value: 'High',
      description: 'Requires attention',
      type: 'risk'
    },
    {
      label: 'AI Confidence',
      value: '94%',
      description: 'High confidence',
      type: 'confidence'
    },
    {
      label: 'Urgency Score',
      value: '82/100',
      description: 'Priority review',
      type: 'urgency'
    }
  ];

}