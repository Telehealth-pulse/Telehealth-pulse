import { Component } from '@angular/core';

// Doctor Header & Statistics
import { DoctorHeaderComponent } from '../../../shared/components/doctor-header/doctor-header';
import { DoctorStatsComponent } from '../../../shared/components/doctor-stats/doctor-stats';

// Appointments & Patient Queue
import { DoctorAppointmentsComponent } from '../../../shared/components/doctor-appointments/doctor-appointments';
import { PatientQueueComponent } from '../../../shared/components/patient-queue/patient-queue';

// AI Triage & Critical Monitoring
import { TriageAlertsComponent } from '../../../shared/components/triage-alerts/triage-alerts';
import { CriticalPatientsComponent } from '../../../shared/components/critical-patients/critical-patients';

// Patient Management
import { DoctorPatientsComponent } from '../../../shared/components/doctor-patients/doctor-patients';
import { RecentConsultationsComponent } from '../../../shared/components/recent-consultations/recent-consultations';

// Schedule & Quick Actions
import { DoctorScheduleComponent } from '../../../shared/components/doctor-schedule/doctor-schedule';
import { DoctorQuickActionsComponent } from '../../../shared/components/doctor-quick-actions/doctor-quick-actions';

@Component({
  selector: 'app-doctor-dashboard',

  standalone: true,

  imports: [
    DoctorHeaderComponent,
    DoctorStatsComponent,
    DoctorAppointmentsComponent,
    PatientQueueComponent,
    TriageAlertsComponent,
    CriticalPatientsComponent,
    DoctorPatientsComponent,
    RecentConsultationsComponent,
    DoctorScheduleComponent,
    DoctorQuickActionsComponent
  ],

  templateUrl: './dashboard.html',

  styleUrl: './dashboard.scss'
})
export class Dashboard {

}