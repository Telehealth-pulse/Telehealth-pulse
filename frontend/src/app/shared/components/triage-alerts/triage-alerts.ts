import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TriageAlert {
  id: number;
  patient: string;
  condition: string;
  score: number;
  priority: 'Critical' | 'High' | 'Moderate';
  time: string;
}

@Component({
  selector: 'app-triage-alerts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './triage-alerts.html',
  styleUrl: './triage-alerts.scss'
})
export class TriageAlertsComponent {

  alerts: TriageAlert[] = [
    {
      id: 1,
      patient: 'Ravi Kumar',
      condition: 'Severe chest pain with breathing difficulty',
      score: 94,
      priority: 'Critical',
      time: '2 min ago'
    },
    {
      id: 2,
      patient: 'Ananya Sharma',
      condition: 'High fever and abnormal heart rate',
      score: 82,
      priority: 'High',
      time: '8 min ago'
    },
    {
      id: 3,
      patient: 'Kiran Rao',
      condition: 'Persistent dizziness and weakness',
      score: 68,
      priority: 'Moderate',
      time: '15 min ago'
    }
  ];

  reviewPatient(alert: TriageAlert): void {
    console.log('Reviewing patient:', alert.patient);
  }
}