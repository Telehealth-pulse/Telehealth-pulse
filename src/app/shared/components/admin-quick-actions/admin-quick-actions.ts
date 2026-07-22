import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface AdminAction {
  title: string;
  description: string;
  icon: string;
  type: string;
}

@Component({
  selector: 'app-admin-quick-actions',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-quick-actions.html',
  styleUrl: './admin-quick-actions.scss'
})
export class AdminQuickActionsComponent {

  actions: AdminAction[] = [
    {
      title: 'Add Doctor',
      description: 'Create doctor account',
      icon: '🩺',
      type: 'doctor'
    },
    {
      title: 'Manage Users',
      description: 'View platform users',
      icon: '👥',
      type: 'users'
    },
    {
      title: 'Generate Report',
      description: 'Export analytics report',
      icon: '📊',
      type: 'report'
    },
    {
      title: 'System Settings',
      description: 'Configure platform',
      icon: '⚙️',
      type: 'settings'
    },
    {
      title: 'Audit Logs',
      description: 'Review system activity',
      icon: '📋',
      type: 'audit'
    },
    {
      title: 'Security Center',
      description: 'Monitor security status',
      icon: '🛡️',
      type: 'security'
    }
  ];

  handleAction(action: AdminAction): void {
    console.log('Admin action:', action.title);
  }

}