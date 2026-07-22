import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-recent-consultations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent-consultations.html',
  styleUrl: './recent-consultations.scss'
})
export class RecentConsultationsComponent {

  consultations = [
    {
      patient: 'Meera Patel',
      condition: 'ECG Review',
      date: 'Today',
      result: 'Stable'
    },
    {
      patient: 'Vikram Singh',
      condition: 'Cardiac Assessment',
      date: 'Yesterday',
      result: 'Follow-up'
    },
    {
      patient: 'Ananya Sharma',
      condition: 'Blood Pressure Review',
      date: '16 Jul',
      result: 'Improved'
    }
  ];
}