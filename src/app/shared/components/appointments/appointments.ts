import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Appointment {
  doctor: string;
  department: string;
  date: string;
  time: string;
  status: 'Upcoming' | 'Confirmed';
}

@Component({
  selector: 'app-appointments',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './appointments.html',
  styleUrl: './appointments.scss'
})
export class AppointmentsComponent {

  appointments: Appointment[] = [
    {
      doctor: 'Dr. Rajesh Kumar',
      department: 'Cardiology',
      date: 'Tomorrow',
      time: '10:30 AM',
      status: 'Upcoming'
    },
    {
      doctor: 'Dr. Priya Sharma',
      department: 'Dermatology',
      date: '25 Jul',
      time: '02:00 PM',
      status: 'Confirmed'
    },
    {
      doctor: 'Dr. Arun Verma',
      department: 'General Medicine',
      date: '30 Jul',
      time: '11:15 AM',
      status: 'Confirmed'
    }
  ];

  bookAppointment(): void {
    console.log('Book appointment clicked');
  }

  viewAll(): void {
    console.log('View all appointments clicked');
  }
}