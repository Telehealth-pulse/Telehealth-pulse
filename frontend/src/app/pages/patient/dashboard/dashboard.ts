import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';

import { DashboardHeaderComponent } from '../../../shared/components/dashboard-header/dashboard-header';
import { HealthScoreComponent } from '../../../shared/components/health-score/health-score';
import { StatsCardsComponent } from '../../../shared/components/stats-cards/stats-cards';
import { AppointmentsComponent } from '../../../shared/components/appointments/appointments';
import { AlertsComponent } from '../../../shared/components/alerts/alerts';
import { ReportsComponent } from '../../../shared/components/reports/reports';
import { ActivityComponent } from '../../../shared/components/activity/activity';
import { CalendarComponent } from '../../../shared/components/calendar/calendar';
import { TimelineComponent } from '../../../shared/components/timeline/timeline';
import { HealthTrendComponent } from '../../../shared/components/health-trend/health-trend';
import { HealthTipsComponent } from '../../../shared/components/health-tips/health-tips';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    DashboardHeaderComponent,
    HealthScoreComponent,
    StatsCardsComponent,
    AppointmentsComponent,
    AlertsComponent,
    ReportsComponent,
    ActivityComponent,
    CalendarComponent,
    TimelineComponent,
    HealthTrendComponent,
    HealthTipsComponent
  ],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})
export class PatientDashboardComponent {}