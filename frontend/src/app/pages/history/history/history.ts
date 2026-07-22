import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterLink } from '@angular/router';

interface MedicalRecord {
  id: number;

  date: string;

  type:
    | 'consultation'
    | 'assessment'
    | 'report'
    | 'prescription';

  title: string;

  description: string;

  doctor: string;

  department: string;

  severity:
    | 'Low'
    | 'Medium'
    | 'High';

  status:
    | 'Completed'
    | 'Reviewed'
    | 'Active';

  reference: string;
}

@Component({
  selector: 'app-history',

  standalone: true,

  imports: [
    CommonModule,
    FormsModule,
    RouterLink
  ],

  templateUrl: './history.html',

  styleUrls: ['./history.scss']
})
export class History {

  searchTerm = '';

  selectedType = 'all';

  selectedSeverity = 'all';


  records: MedicalRecord[] = [

    {
      id: 1,

      date: '16 Jul 2026',

      type: 'assessment',

      title: 'AI Health Assessment',

      description:
        'AI-powered symptom assessment completed for chest discomfort and shortness of breath.',

      doctor: 'TeleHealth AI',

      department: 'AI Triage',

      severity: 'High',

      status: 'Reviewed',

      reference: 'THP-2026-0716'
    },

    {
      id: 2,

      date: '10 Jul 2026',

      type: 'consultation',

      title: 'Cardiology Consultation',

      description:
        'Routine cardiac consultation. Blood pressure and heart rate were reviewed and found stable.',

      doctor: 'Dr. Rajesh Kumar',

      department: 'Cardiology',

      severity: 'Medium',

      status: 'Completed',

      reference: 'VIS-2026-1842'
    },

    {
      id: 3,

      date: '05 Jul 2026',

      type: 'report',

      title: 'Blood Test Report',

      description:
        'Complete blood count and routine laboratory investigation results were uploaded.',

      doctor: 'City Diagnostic Lab',

      department: 'Laboratory',

      severity: 'Low',

      status: 'Reviewed',

      reference: 'LAB-2026-0921'
    },

    {
      id: 4,

      date: '28 Jun 2026',

      type: 'prescription',

      title: 'Medication Prescription',

      description:
        'Medication schedule reviewed and updated following a general medical consultation.',

      doctor: 'Dr. Priya Sharma',

      department: 'General Medicine',

      severity: 'Low',

      status: 'Active',

      reference: 'RX-2026-0645'
    },

    {
      id: 5,

      date: '20 Jun 2026',

      type: 'consultation',

      title: 'General Health Checkup',

      description:
        'Routine preventive health examination including vital signs and general wellness review.',

      doctor: 'Dr. Arun Verma',

      department: 'General Medicine',

      severity: 'Low',

      status: 'Completed',

      reference: 'VIS-2026-1598'
    }

  ];


  get filteredRecords(): MedicalRecord[] {

    const search =
      this.searchTerm
        .trim()
        .toLowerCase();

    return this.records.filter(record => {

      const matchesSearch =

        !search ||

        record.title
          .toLowerCase()
          .includes(search) ||

        record.description
          .toLowerCase()
          .includes(search) ||

        record.doctor
          .toLowerCase()
          .includes(search) ||

        record.department
          .toLowerCase()
          .includes(search);


      const matchesType =

        this.selectedType === 'all' ||

        record.type === this.selectedType;


      const matchesSeverity =

        this.selectedSeverity === 'all' ||

        record.severity.toLowerCase()
          === this.selectedSeverity;


      return (
        matchesSearch &&
        matchesType &&
        matchesSeverity
      );

    });

  }


  get totalRecords(): number {

    return this.records.length;

  }


  get consultationCount(): number {

    return this.records.filter(
      record =>
        record.type === 'consultation'
    ).length;

  }


  get assessmentCount(): number {

    return this.records.filter(
      record =>
        record.type === 'assessment'
    ).length;

  }


  get reportCount(): number {

    return this.records.filter(
      record =>
        record.type === 'report'
    ).length;

  }


  clearFilters(): void {

    this.searchTerm = '';

    this.selectedType = 'all';

    this.selectedSeverity = 'all';

  }

}