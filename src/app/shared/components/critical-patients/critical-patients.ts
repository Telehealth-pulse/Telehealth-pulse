import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface CriticalPatient {
  name: string;
  initials: string;
  room: string;
  condition: string;
  heartRate: number;
  oxygen: number;
  status: 'Critical' | 'Watch';
}

@Component({
  selector: 'app-critical-patients',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './critical-patients.html',
  styleUrl: './critical-patients.scss'
})
export class CriticalPatientsComponent {

  patients: CriticalPatient[] = [
    {
      name: 'Ravi Kumar',
      initials: 'RK',
      room: 'ER-04',
      condition: 'Chest Pain',
      heartRate: 118,
      oxygen: 91,
      status: 'Critical'
    },
    {
      name: 'Suresh Patel',
      initials: 'SP',
      room: 'ICU-08',
      condition: 'Cardiac Observation',
      heartRate: 102,
      oxygen: 94,
      status: 'Watch'
    },
    {
      name: 'Lakshmi Devi',
      initials: 'LD',
      room: 'ICU-03',
      condition: 'Post Surgery',
      heartRate: 96,
      oxygen: 95,
      status: 'Watch'
    }
  ];

}