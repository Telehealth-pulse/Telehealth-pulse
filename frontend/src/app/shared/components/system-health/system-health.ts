import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface SystemService {
  name: string;
  description: string;
  uptime: string;
  status: 'Operational' | 'Warning' | 'Offline';
  icon: string;
}

@Component({
  selector: 'app-system-health',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './system-health.html',
  styleUrl: './system-health.scss'
})
export class SystemHealthComponent {

  overallHealth = 99.8;

  services: SystemService[] = [
    {
      name: 'API Server',
      description: 'Backend REST services',
      uptime: '99.99%',
      status: 'Operational',
      icon: '⚡'
    },
    {
      name: 'Database',
      description: 'Patient & clinical records',
      uptime: '99.98%',
      status: 'Operational',
      icon: '🗄️'
    },
    {
      name: 'AI Triage Engine',
      description: 'AI assessment services',
      uptime: '99.82%',
      status: 'Operational',
      icon: '🤖'
    },
    {
      name: 'Notification Service',
      description: 'Email & alert delivery',
      uptime: '98.70%',
      status: 'Warning',
      icon: '🔔'
    }
  ];

}