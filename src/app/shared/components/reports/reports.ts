import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface MedicalReport {
  name: string;
  category: string;
  date: string;
  type: string;
  status: 'Completed' | 'Pending Review';
  icon: string;
}

@Component({
  selector: 'app-reports',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reports.html',
  styleUrl: './reports.scss'
})
export class ReportsComponent {

  reports: MedicalReport[] = [
    {
      name: 'Blood Test Report',
      category: 'Laboratory',
      date: '15 Jul 2026',
      type: 'PDF',
      status: 'Completed',
      icon: '🧪'
    },
    {
      name: 'Chest X-Ray',
      category: 'Radiology',
      date: '10 Jul 2026',
      type: 'Image',
      status: 'Completed',
      icon: '🩻'
    },
    {
      name: 'MRI Scan',
      category: 'Neurology',
      date: '02 Jul 2026',
      type: 'PDF',
      status: 'Pending Review',
      icon: '🧠'
    }
  ];

  viewAll(): void {
    console.log('View all reports clicked');
  }

  viewReport(report: MedicalReport): void {
    console.log('Opening report:', report);
  }
}