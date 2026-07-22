import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doctor-quick-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-quick-actions.html',
  styleUrl: './doctor-quick-actions.scss'
})
export class DoctorQuickActionsComponent {

  actions = [
    {
      icon: '👤',
      title: 'Add Patient'
    },
    {
      icon: '📅',
      title: 'New Appointment'
    },
    {
      icon: '📋',
      title: 'Write Prescription'
    },
    {
      icon: '📄',
      title: 'Medical Report'
    },
    {
      icon: '💬',
      title: 'Patient Message'
    },
    {
      icon: '🚨',
      title: 'Emergency Alert'
    }
  ];

  performAction(action: string): void {
    console.log('Quick action:', action);
  }
}