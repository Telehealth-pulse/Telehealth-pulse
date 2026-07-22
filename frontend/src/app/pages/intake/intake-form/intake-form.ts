import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';

@Component({
  selector: 'app-intake-form',
  standalone: true,

  imports: [
    CommonModule,
    ReactiveFormsModule
  ],

  templateUrl: './intake-form.html',
  styleUrls: ['./intake-form.scss']
})
export class IntakeForm {

  private fb = inject(FormBuilder);

  isAnalyzing = false;

  commonSymptoms: string[] = [
    'Headache',
    'Fever',
    'Cough',
    'Fatigue',
    'Dizziness',
    'Nausea',
    'Chest Pain'
  ];

  intakeForm = this.fb.group({

    fullName: [
      '',
      Validators.required
    ],

    age: [
      '',
      Validators.required
    ],

    gender: [
      '',
      Validators.required
    ],

    phone: [
      '',
      Validators.required
    ],

    symptoms: [
      '',
      Validators.required
    ],

    duration: [
      '',
      Validators.required
    ],

    medicalHistory: ['']

  });


  addSymptom(symptom: string): void {

    const current =
      this.intakeForm.controls.symptoms.value?.trim() || '';

    const existingSymptoms =
      current
        .split(',')
        .map(item => item.trim().toLowerCase())
        .filter(Boolean);

    if (existingSymptoms.includes(symptom.toLowerCase())) {
      return;
    }

    const updatedValue =
      current
        ? `${current}, ${symptom}`
        : symptom;

    this.intakeForm.controls.symptoms.setValue(updatedValue);

  }


  onSubmitForm(): void {

    if (this.intakeForm.invalid) {

      this.intakeForm.markAllAsTouched();

      return;

    }

    this.isAnalyzing = true;

    console.log(
      'AI Health Assessment:',
      this.intakeForm.getRawValue()
    );

    /*
      Temporary UI state.

      Later this should be replaced with:
      IntakeService -> backend -> AI triage -> /triage
    */

    setTimeout(() => {

      this.isAnalyzing = false;

    }, 1500);

  }

}