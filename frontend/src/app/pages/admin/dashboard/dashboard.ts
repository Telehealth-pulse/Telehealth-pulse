import { Component } from '@angular/core';

import { AdminHeaderComponent } from '../../../shared/components/admin-header/admin-header';
import { AdminStatsComponent } from '../../../shared/components/admin-stats/admin-stats';

import { UserManagementComponent } from '../../../shared/components/user-management/user-management';
import { DoctorVerificationComponent } from '../../../shared/components/doctor-verification/doctor-verification';

import { AppointmentAnalyticsComponent } from '../../../shared/components/appointment-analytics/appointment-analytics';
import { SystemHealthComponent } from '../../../shared/components/system-health/system-health';

import { AiTriageAnalyticsComponent } from '../../../shared/components/ai-triage-analytics/ai-triage-analytics';
import { AdminActivityComponent } from '../../../shared/components/admin-activity/admin-activity';
import { AdminQuickActionsComponent } from '../../../shared/components/admin-quick-actions/admin-quick-actions';

@Component({
  selector: 'app-admin-dashboard',

  standalone: true,

  imports: [
    AdminHeaderComponent,
    AdminStatsComponent,

    UserManagementComponent,
    DoctorVerificationComponent,

    AppointmentAnalyticsComponent,
    SystemHealthComponent,

    AiTriageAnalyticsComponent,
    AdminActivityComponent,
    AdminQuickActionsComponent
  ],

  templateUrl: './dashboard.html',

  styleUrl: './dashboard.scss'
})
export class Dashboard {

}