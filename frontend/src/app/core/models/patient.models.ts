export interface Vitals {
  temperature?: number; // In °F
  bloodPressureSys?: number; // In mmHg
  bloodPressureDias?: number; // In mmHg
  pulseRate?: number; // In bpm
  painScale?: number; // 0-10 slider
  severity?: 'low' | 'medium' | 'high' | 'critical';
}

export interface IntakeForm {
  id: string;
  patientId: string;
  patientName: string;
  age: number;
  gender: 'male' | 'female' | 'other';
  phoneNumber: string;
  medicalHistory: string;
  symptoms: string;
  duration: string;
  vitals: Vitals;
  attachments?: string[]; // URLs of uploaded files
  images?: string[]; // URLs of uploaded symptoms photos
  voiceUrl?: string; // URL placeholder of voice note
  status: 'draft' | 'pending' | 'reviewed' | 'critical';
  triageResultId?: string;
  createdAt: string;
  updatedAt: string;
}

export interface MedicalHistoryItem {
  id: string;
  date: string;
  type: 'visit' | 'intake' | 'prescription' | 'report';
  title: string;
  description: string;
  doctorName?: string;
  notes?: string;
  attachments?: string[];
}
