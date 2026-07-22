import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface DoctorRequest {
  id: number;
  name: string;
  specialty: string;
  experience: string;
  license: string;
  status: 'Pending' | 'Approved' | 'Rejected';
}

@Component({
  selector: 'app-doctor-verification',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './doctor-verification.html',
  styleUrl: './doctor-verification.scss'
})
export class DoctorVerificationComponent {

  doctors: DoctorRequest[] = [
    {
      id: 1,
      name: 'Dr. Rahul Verma',
      specialty: 'Cardiology',
      experience: '8 years',
      license: 'MED-28471',
      status: 'Pending'
    },
    {
      id: 2,
      name: 'Dr. Neha Kapoor',
      specialty: 'Dermatology',
      experience: '6 years',
      license: 'MED-39218',
      status: 'Pending'
    },
    {
      id: 3,
      name: 'Dr. Ajay Kumar',
      specialty: 'Neurology',
      experience: '11 years',
      license: 'MED-18452',
      status: 'Pending'
    }
  ];

  approve(doctor: DoctorRequest): void {
    doctor.status = 'Approved';
  }

  reject(doctor: DoctorRequest): void {
    doctor.status = 'Rejected';
  }

}