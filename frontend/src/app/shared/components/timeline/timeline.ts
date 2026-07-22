import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MedicalTimelineEvent {
  id: number;
  date: string;
  year: string;
  title: string;
  description: string;
  doctor: string;
  category: 'appointment' | 'report' | 'assessment' | 'medication';
  icon: string;
}

@Component({
  selector: 'app-timeline',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './timeline.html',
  styleUrl: './timeline.scss'
})
export class TimelineComponent {

  timelineEvents: MedicalTimelineEvent[] = [
    {
      id: 1,
      date: '17 Jul',
      year: '2026',
      title: 'AI Health Assessment Completed',
      description:
        'Your latest AI health assessment was completed with an overall health score of 87%.',
      doctor: 'TeleHealth AI',
      category: 'assessment',
      icon: '🤖'
    },
    {
      id: 2,
      date: '15 Jul',
      year: '2026',
      title: 'Blood Test Completed',
      description:
        'Routine blood test completed. Results were added to your medical records.',
      doctor: 'City Diagnostic Lab',
      category: 'report',
      icon: '🧪'
    },
    {
      id: 3,
      date: '10 Jul',
      year: '2026',
      title: 'Cardiology Consultation',
      description:
        'Routine cardiac consultation completed. Blood pressure and heart rate were normal.',
      doctor: 'Dr. Rajesh Kumar',
      category: 'appointment',
      icon: '❤️'
    },
    {
      id: 4,
      date: '02 Jul',
      year: '2026',
      title: 'Medication Updated',
      description:
        'Your medication schedule was reviewed and updated.',
      doctor: 'Dr. Priya Sharma',
      category: 'medication',
      icon: '💊'
    }
  ];

  showAll = false;

  get visibleEvents(): MedicalTimelineEvent[] {

    if (this.showAll) {
      return this.timelineEvents;
    }

    return this.timelineEvents.slice(0, 3);
  }

  toggleTimeline(): void {
    this.showAll = !this.showAll;
  }

}