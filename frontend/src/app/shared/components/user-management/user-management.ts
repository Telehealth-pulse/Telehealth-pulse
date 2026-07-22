import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface PlatformUser {
  id: string;
  name: string;
  email: string;
  role: 'Patient' | 'Doctor';
  status: 'Active' | 'Inactive';
  joined: string;
}

@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.scss'
})
export class UserManagementComponent {

  users: PlatformUser[] = [
    {
      id: 'USR-1001',
      name: 'Arjun Reddy',
      email: 'arjun@example.com',
      role: 'Patient',
      status: 'Active',
      joined: '18 Jul 2026'
    },
    {
      id: 'USR-1002',
      name: 'Dr. Priya Sharma',
      email: 'priya@example.com',
      role: 'Doctor',
      status: 'Active',
      joined: '17 Jul 2026'
    },
    {
      id: 'USR-1003',
      name: 'Sneha Rao',
      email: 'sneha@example.com',
      role: 'Patient',
      status: 'Active',
      joined: '15 Jul 2026'
    },
    {
      id: 'USR-1004',
      name: 'Vikram Singh',
      email: 'vikram@example.com',
      role: 'Patient',
      status: 'Inactive',
      joined: '12 Jul 2026'
    }
  ];

  viewUser(user: PlatformUser): void {
    console.log('Viewing user:', user.id);
  }

}