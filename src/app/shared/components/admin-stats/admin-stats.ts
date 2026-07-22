import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AdminStat {
  title: string;
  value: string;
  change: string;
  icon: string;
  type: string;
}

@Component({
  selector: 'app-admin-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-stats.html',
  styleUrl: './admin-stats.scss'
})
export class AdminStatsComponent {

  stats: AdminStat[] = [
    {
      title: 'Total Patients',
      value: '12,480',
      change: '+8.4%',
      icon: '👥',
      type: 'patients'
    },
    {
      title: 'Active Doctors',
      value: '486',
      change: '+3.2%',
      icon: '🩺',
      type: 'doctors'
    },
    {
      title: 'Appointments Today',
      value: '1,284',
      change: '+12.5%',
      icon: '📅',
      type: 'appointments'
    },
    {
      title: 'AI Assessments',
      value: '8,942',
      change: '+18.7%',
      icon: '🤖',
      type: 'ai'
    }
  ];

}