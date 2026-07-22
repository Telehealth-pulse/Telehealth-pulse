import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface PatientProfile {
  name: string;
  age: number;
  dateOfBirth: string;
  gender: string;
  email: string;
  phone: string;
  bloodGroup: string;
  height: string;
  weight: string;
  allergies: string;
  medicalHistory: string;
  medications: string;
  emergencyContact: string;
  emergencyRelation: string;
  emergencyPhone: string;
}

@Component({
  selector: 'app-profile',
  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './profile.html',
  styleUrls: ['./profile.scss']
})
export class Profile {

  isEditing = false;

  savedMessage = false;

  patient: PatientProfile = {
    name: 'Krishna',
    age: 21,
    dateOfBirth: '2005-04-15',
    gender: 'Male',
    email: 'krishna@example.com',
    phone: '+91 9876543210',
    bloodGroup: 'O+',
    height: '175 cm',
    weight: '72 kg',
    allergies: 'No known allergies',
    medicalHistory: 'No chronic illnesses reported',
    medications: 'Vitamin D',
    emergencyContact: 'Emergency Contact',
    emergencyRelation: 'Family',
    emergencyPhone: '+91 9876500000'
  };

  private originalPatient: PatientProfile = {
    ...this.patient
  };

  get initials(): string {

    const names =
      this.patient.name
        .trim()
        .split(' ')
        .filter(Boolean);

    if (names.length === 0) {
      return 'P';
    }

    if (names.length === 1) {
      return names[0]
        .charAt(0)
        .toUpperCase();
    }

    return (
      names[0].charAt(0) +
      names[names.length - 1].charAt(0)
    ).toUpperCase();

  }

  editProfile(): void {

    this.originalPatient = {
      ...this.patient
    };

    this.savedMessage = false;

    this.isEditing = true;

  }

  cancelEdit(): void {

    this.patient = {
      ...this.originalPatient
    };

    this.isEditing = false;

    this.savedMessage = false;

  }

  saveProfile(): void {

    this.originalPatient = {
      ...this.patient
    };

    this.isEditing = false;

    this.savedMessage = true;

    /*
      BACKEND INTEGRATION LATER:

      Your existing AuthService already contains:

      updateProfile(updatedUser: Partial<User>)

      When the backend profile API is ready,
      connect the required fields here.
    */

    setTimeout(() => {

      this.savedMessage = false;

    }, 3000);

  }

}