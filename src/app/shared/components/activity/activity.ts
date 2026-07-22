import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface ActivityItem {
  icon: string;
  title: string;
  description: string;
  time: string;
  type: 'assessment' | 'report' | 'appointment' | 'profile';
}

@Component({
  selector: 'app-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './activity.html',
  styleUrl: './activity.scss'
})
export class ActivityComponent {

  activities: ActivityItem[] = [
    {
      icon: '✅',
      title: 'AI Assessment Completed',
      description: 'Your AI-powered health assessment was completed successfully.',
      time: 'Today',
      type: 'assessment'
    },
    {
      icon: '📄',
      title: 'Blood Test Report Uploaded',
      description: 'A new blood test report was added to your medical records.',
      time: 'Yesterday',
      type: 'report'
    },
    {
      icon: '📅',
      title: 'Cardiology Appointment Booked',
      description: 'Appointment scheduled with Dr. Rajesh Kumar.',
      time: '2 days ago',
      type: 'appointment'
    },
    {
      icon: '👤',
      title: 'Profile Updated',
      description: 'Your personal health information was updated.',
      time: '5 days ago',
      type: 'profile'
    }
  ];

  viewAll(): void {
    console.log('View all activity clicked');
  }
}