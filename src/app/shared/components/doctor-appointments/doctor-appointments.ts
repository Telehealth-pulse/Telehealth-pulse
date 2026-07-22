import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DoctorAppointment {
  id: number;
  patient: string;
  initials: string;
  age: number;
  reason: string;
  time: string;
  type: string;
  status: 'Waiting' | 'Confirmed' | 'Completed';
}

@Component({
  selector: 'app-doctor-appointments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-appointments.html',
  styleUrl: './doctor-appointments.scss'
})
export class DoctorAppointmentsComponent {

  appointments: DoctorAppointment[] = [
    {
      id: 1,
      patient: 'Arjun Reddy',
      initials: 'AR',
      age: 34,
      reason: 'Chest Pain Follow-up',
      time: '10:00 AM',
      type: 'In-Person',
      status: 'Waiting'
    },
    {
      id: 2,
      patient: 'Sneha Rao',
      initials: 'SR',
      age: 29,
      reason: 'Blood Pressure Review',
      time: '10:30 AM',
      type: 'Video',
      status: 'Confirmed'
    },
    {
      id: 3,
      patient: 'Vikram Singh',
      initials: 'VS',
      age: 52,
      reason: 'Cardiac Assessment',
      time: '11:15 AM',
      type: 'In-Person',
      status: 'Confirmed'
    },
    {
      id: 4,
      patient: 'Meera Patel',
      initials: 'MP',
      age: 41,
      reason: 'ECG Report Review',
      time: '12:00 PM',
      type: 'Video',
      status: 'Completed'
    }
  ];

  startConsultation(appointment: DoctorAppointment): void {

    appointment.status = 'Completed';

    console.log(
      'Consultation started for:',
      appointment.patient
    );
  }
}