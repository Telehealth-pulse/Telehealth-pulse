import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { DoctorDashboardStats, PatientReviewRequest, CriticalAlert, Appointment } from '../models/doctor.models';

@Injectable({
  providedIn: 'root'
})
export class DoctorService {
  private readonly http = inject(HttpClient);

  getDashboardStats(): Observable<DoctorDashboardStats> {
    return this.http.get<DoctorDashboardStats>('/api/doctor/dashboard');
  }

  getPatientsForReview(): Observable<PatientReviewRequest[]> {
    return this.http.get<PatientReviewRequest[]>('/api/doctor/patients');
  }

  submitReview(review: { id: string; status: 'approved' | 'rejected' | 'scheduled'; doctorNotes: string; prescription?: string }): Observable<PatientReviewRequest> {
    return this.http.post<PatientReviewRequest>('/api/doctor/review', review);
  }

  getCriticalAlerts(): Observable<CriticalAlert[]> {
    return this.http.get<CriticalAlert[]>('/api/doctor/alerts');
  }

  triggerSmsAlert(alertId: string): Observable<{ success: boolean; status: 'sent' | 'delivered' | 'failed' }> {
    return this.http.post<{ success: boolean; status: 'sent' | 'delivered' | 'failed' }>(`/api/doctor/alerts/${alertId}/notify`, {});
  }

  assignDoctor(alertId: string, doctorId: string, doctorName: string): Observable<CriticalAlert> {
    return this.http.post<CriticalAlert>(`/api/doctor/alerts/${alertId}/assign`, { doctorId, doctorName });
  }

  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>('/api/doctor/appointments');
  }

  scheduleAppointment(apt: Partial<Appointment>): Observable<Appointment> {
    return this.http.post<Appointment>('/api/doctor/schedule-appointment', apt);
  }
}
