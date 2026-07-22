import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AdminActivity {
  title: string;
  description: string;
  time: string;
  icon: string;
  type: 'user' | 'doctor' | 'system' | 'security';
}

@Component({
  selector: 'app-admin-activity',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-activity.html',
  styleUrl: './admin-activity.scss'
})
export class AdminActivityComponent {

  activities: AdminActivity[] = [
    {
      title: 'New Doctor Registered',
      description: 'Dr. Rahul Verma submitted verification documents.',
      time: '10 mins ago',
      icon: 'DR',
      type: 'doctor'
    },
    {
      title: 'New Patient Account',
      description: 'A new patient account was successfully created.',
      time: '24 mins ago',
      icon: 'PT',
      type: 'user'
    },
    {
      title: 'System Backup Completed',
      description: 'Scheduled healthcare database backup completed.',
      time: '1 hour ago',
      icon: 'DB',
      type: 'system'
    },
    {
      title: 'Security Login Alert',
      description: 'Administrator login detected from a new session.',
      time: '2 hours ago',
      icon: 'SC',
      type: 'security'
    }
  ];

}