import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-doctor-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-header.html',
  styleUrl: './doctor-header.scss'
})
export class DoctorHeaderComponent {

  doctorName = 'Dr. Sarah Wilson';

  specialization = 'General Medicine';

  hospital = 'TeleHealth Pulse Medical Center';

  notifications = 3;

  today = new Date();

}