import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface HealthAlert {
  type: 'success' | 'warning' | 'danger';
  icon: string;
  title: string;
  message: string;
  time: string;
}

@Component({
  selector: 'app-alerts',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './alerts.html',
  styleUrl: './alerts.scss'
})
export class AlertsComponent {

  alerts: HealthAlert[] = [
    {
      type: 'success',
      icon: '❤️',
      title: 'Blood Pressure Normal',
      message: 'Your latest blood pressure reading is within the normal range.',
      time: 'Today'
    },
    {
      type: 'warning',
      icon: '💉',
      title: 'Vaccination Reminder',
      message: 'Your booster vaccination is due next week.',
      time: '1 day ago'
    },
    {
      type: 'danger',
      icon: '⚠️',
      title: 'Annual Checkup Overdue',
      message: 'Your annual health checkup is pending. Schedule an appointment soon.',
      time: '3 days ago'
    }
  ];

  viewAll(): void {
    console.log('View all alerts clicked');
  }
}