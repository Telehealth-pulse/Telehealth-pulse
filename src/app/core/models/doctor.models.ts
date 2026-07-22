import { IntakeForm } from './patient.models';
import { TriageResult } from './triage.models';

export interface DoctorDashboardStats {
  todayPatients: number;
  criticalAlerts: number;
  pendingReviews: number;
  completedReviews: number;
}

export interface PatientReviewRequest {
  id: string;
  intakeForm: IntakeForm;
  triageResult: TriageResult;
  doctorNotes?: string;
  prescription?: string;
  status: 'pending' | 'approved' | 'rejected' | 'scheduled';
  reviewedAt?: string;
}

export interface CriticalAlert {
  id: string;
  intakeFormId: string;
  patientName: string;
  age: number;
  urgencyScore: number;
  emergencyTier: string;
  symptoms: string;
  vitalsSummary: string;
  time: string; // duration ago (e.g. "5 mins ago")
  status: 'pending' | 'notified' | 'assigned';
  smsSent: boolean;
  smsStatus?: 'sent' | 'delivered' | 'failed';
  assignedDoctorId?: string;
  assignedDoctorName?: string;
}

export interface Appointment {
  id: string;
  patientId: string;
  patientName: string;
  doctorId: string;
  doctorName: string;
  dateTime: string; // ISO string
  type: 'in-person' | 'video' | 'follow-up';
  status: 'upcoming' | 'completed' | 'cancelled';
  notes?: string;
}
