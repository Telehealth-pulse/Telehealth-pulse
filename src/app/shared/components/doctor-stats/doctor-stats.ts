import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DoctorStat {
  title: string;
  value: string;
  description: string;
  trend: string;
  type: 'appointments' | 'patients' | 'reviews' | 'alerts';
}

@Component({
  selector: 'app-doctor-stats',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-stats.html',
  styleUrl: './doctor-stats.scss'
})
export class DoctorStatsComponent {

  stats: DoctorStat[] = [
    {
      title: 'Today Appointments',
      value: '12',
      description: '3 appointments remaining',
      trend: '+8%',
      type: 'appointments'
    },
    {
      title: 'Patients Today',
      value: '9',
      description: 'Consultations completed',
      trend: '+12%',
      type: 'patients'
    },
    {
      title: 'Pending Reviews',
      value: '5',
      description: 'Cases need attention',
      trend: 'Priority',
      type: 'reviews'
    },
    {
      title: 'Critical Alerts',
      value: '2',
      description: 'Require immediate review',
      trend: 'Urgent',
      type: 'alerts'
    }
  ];

}