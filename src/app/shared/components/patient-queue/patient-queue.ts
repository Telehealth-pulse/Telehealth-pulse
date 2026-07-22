import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface QueuePatient {
  token: number;
  name: string;
  reason: string;
  waitingTime: string;
  priority: 'Normal' | 'Priority' | 'Emergency';
}

@Component({
  selector: 'app-patient-queue',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './patient-queue.html',
  styleUrl: './patient-queue.scss'
})
export class PatientQueueComponent {

  patients: QueuePatient[] = [
    {
      token: 21,
      name: 'Arjun Reddy',
      reason: 'Chest discomfort',
      waitingTime: '12 min',
      priority: 'Priority'
    },
    {
      token: 22,
      name: 'Sneha Rao',
      reason: 'Hypertension review',
      waitingTime: '8 min',
      priority: 'Normal'
    },
    {
      token: 23,
      name: 'Ravi Kumar',
      reason: 'Severe chest pain',
      waitingTime: '3 min',
      priority: 'Emergency'
    },
    {
      token: 24,
      name: 'Anjali Das',
      reason: 'Routine follow-up',
      waitingTime: '2 min',
      priority: 'Normal'
    }
  ];

  callPatient(patient: QueuePatient): void {

    console.log(
      'Calling patient:',
      patient.name
    );

  }
}