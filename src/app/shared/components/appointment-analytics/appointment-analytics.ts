import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AppointmentMetric {
  label: string;
  value: number;
  percentage: number;
}

@Component({
  selector: 'app-appointment-analytics',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointment-analytics.html',
  styleUrl: './appointment-analytics.scss'
})
export class AppointmentAnalyticsComponent {

  totalAppointments = 1284;

  completed = 842;

  upcoming = 326;

  cancelled = 116;

  metrics: AppointmentMetric[] = [
    {
      label: 'Mon',
      value: 145,
      percentage: 62
    },
    {
      label: 'Tue',
      value: 184,
      percentage: 78
    },
    {
      label: 'Wed',
      value: 210,
      percentage: 90
    },
    {
      label: 'Thu',
      value: 172,
      percentage: 73
    },
    {
      label: 'Fri',
      value: 225,
      percentage: 96
    },
    {
      label: 'Sat',
      value: 156,
      percentage: 66
    },
    {
      label: 'Sun',
      value: 192,
      percentage: 82
    }
  ];
}