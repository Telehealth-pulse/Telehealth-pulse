import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doctor-schedule',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-schedule.html',
  styleUrl: './doctor-schedule.scss'
})
export class DoctorScheduleComponent {

  schedule = [
    {
      time: '09:00 AM',
      title: 'Morning Rounds',
      location: 'ICU & Ward 3'
    },
    {
      time: '10:00 AM',
      title: 'Patient Consultations',
      location: 'Consultation Room'
    },
    {
      time: '01:00 PM',
      title: 'Lunch Break',
      location: 'Staff Lounge'
    },
    {
      time: '02:00 PM',
      title: 'Telehealth Sessions',
      location: 'Online'
    }
  ];
}