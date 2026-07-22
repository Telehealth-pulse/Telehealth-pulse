import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Patient {
  id: string;
  name: string;
  initials: string;
  age: number;
  gender: string;
  condition: string;
  lastVisit: string;
  risk: 'Low' | 'Medium' | 'High';
}

@Component({
  selector: 'app-doctor-patients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-patients.html',
  styleUrl: './doctor-patients.scss'
})
export class DoctorPatientsComponent {

  patients: Patient[] = [
    {
      id: 'P-1001',
      name: 'Arjun Reddy',
      initials: 'AR',
      age: 34,
      gender: 'Male',
      condition: 'Hypertension',
      lastVisit: '18 Jul 2026',
      risk: 'Medium'
    },
    {
      id: 'P-1002',
      name: 'Sneha Rao',
      initials: 'SR',
      age: 29,
      gender: 'Female',
      condition: 'Cardiac Follow-up',
      lastVisit: '17 Jul 2026',
      risk: 'Low'
    },
    {
      id: 'P-1003',
      name: 'Ravi Kumar',
      initials: 'RK',
      age: 56,
      gender: 'Male',
      condition: 'Chest Pain',
      lastVisit: 'Today',
      risk: 'High'
    }
  ];

  viewPatient(patient: Patient): void {
    console.log('Opening patient:', patient.id);
  }
}