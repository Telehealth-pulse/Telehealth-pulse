import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TriageLevel {
  name: string;
  cases: number;
  percentage: number;
  icon: string;
  type: 'critical' | 'high' | 'medium' | 'low';
}

@Component({
  selector: 'app-ai-triage-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './ai-triage-analytics.html',
  styleUrl: './ai-triage-analytics.scss'
})
export class AiTriageAnalyticsComponent {

  totalAssessments = 8942;

  accuracy = 96.8;

  triageLevels: TriageLevel[] = [
    {
      name: 'Critical Risk',
      cases: 248,
      percentage: 8,
      icon: '🚨',
      type: 'critical'
    },
    {
      name: 'High Risk',
      cases: 786,
      percentage: 18,
      icon: '⚠️',
      type: 'high'
    },
    {
      name: 'Medium Risk',
      cases: 2456,
      percentage: 34,
      icon: '🟡',
      type: 'medium'
    },
    {
      name: 'Low Risk',
      cases: 5452,
      percentage: 61,
      icon: '✅',
      type: 'low'
    }
  ];

}