import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { of, delay } from 'rxjs';
import { User } from '../models/auth.models';
import { IntakeForm, MedicalHistoryItem } from '../models/patient.models';
import { TriageResult, HistoricalCaseMatch } from '../models/triage.models';
import { DoctorDashboardStats, PatientReviewRequest, CriticalAlert, Appointment } from '../models/doctor.models';
import { AdminDashboardStats, SystemHealth, AuditLog } from '../models/admin.models';

// Dynamic Database State stored in localStorage for interactivity
const getDb = <T>(key: string, defaultValue: T): T => {
  const data = localStorage.getItem(`db_${key}`);
  return data ? JSON.parse(data) : defaultValue;
};

const saveDb = <T>(key: string, data: T): void => {
  localStorage.setItem(`db_${key}`, JSON.stringify(data));
};

// Initial Seed Data
const initialUsers: User[] = [
  { id: 'usr-1', email: 'patient@telehealth.com', firstName: 'John', lastName: 'Doe', role: 'patient', phoneNumber: '+1 (555) 123-4567', createdAt: '2026-05-10T10:00:00Z' },
  { id: 'usr-2', email: 'doctor@telehealth.com', firstName: 'Sarah', lastName: 'Jenkins', role: 'doctor', phoneNumber: '+1 (555) 987-6543', specialty: 'Emergency Medicine', clinicName: 'Pulse Triage Center', createdAt: '2026-05-11T09:00:00Z' },
  { id: 'usr-3', email: 'admin@telehealth.com', firstName: 'Alex', lastName: 'Mercer', role: 'admin', phoneNumber: '+1 (555) 000-1111', createdAt: '2026-05-12T08:00:00Z' }
];

const initialIntakes: IntakeForm[] = [
  {
    id: 'int-1',
    patientId: 'usr-1',
    patientName: 'John Doe',
    age: 45,
    gender: 'male',
    phoneNumber: '+1 (555) 123-4567',
    medicalHistory: 'Hypertension, diagnosed in 2021. Managed with Lisinopril.',
    symptoms: 'Crushing chest pain radiating down left arm, accompanied by shortness of breath and cold sweats.',
    duration: '2 hours',
    vitals: {
      temperature: 98.6,
      bloodPressureSys: 165,
      bloodPressureDias: 98,
      pulseRate: 110,
      painScale: 9,
      severity: 'critical'
    },
    status: 'critical',
    triageResultId: 'trg-1',
    createdAt: '2026-07-16T08:30:00Z',
    updatedAt: '2026-07-16T08:30:00Z'
  },
  {
    id: 'int-2',
    patientId: 'usr-1',
    patientName: 'John Doe',
    age: 45,
    gender: 'male',
    phoneNumber: '+1 (555) 123-4567',
    medicalHistory: 'Mild seasonal allergies.',
    symptoms: 'Moderate abdominal pain in lower right quadrant. No nausea, no fever, but tender to touch.',
    duration: '1 day',
    vitals: {
      temperature: 99.1,
      bloodPressureSys: 128,
      bloodPressureDias: 82,
      pulseRate: 85,
      painScale: 5,
      severity: 'high'
    },
    status: 'pending',
    triageResultId: 'trg-2',
    createdAt: '2026-07-15T14:20:00Z',
    updatedAt: '2026-07-15T14:20:00Z'
  }
];

const initialTriageResults: TriageResult[] = [
  {
    id: 'trg-1',
    intakeFormId: 'int-1',
    urgencyScore: 94,
    severity: 'critical',
    emergencyTier: 'Tier 1 - Resuscitation / Emergent',
    suggestedAction: 'Immediate transfer to Emergency Department. Notify cardiac care team.',
    matchingCases: [
      { caseId: 'hc-101', symptoms: 'Acute crushing chest pain, dyspnea, sweating', diagnosis: 'Myocardial Infarction (STEMI)', treatment: 'Angioplasty, Dual antiplatelet therapy', similarity: 96 },
      { caseId: 'hc-102', symptoms: 'Chest pressure, radiating pain, elevated BP', diagnosis: 'Unstable Angina', treatment: 'Sublingual Nitroglycerin, Beta blockers', similarity: 88 }
    ],
    recommendedNextSteps: [
      'Call 911 / Dispatch Ambulance immediately.',
      'Administer 325mg chewable Aspirin if not contraindicated.',
      'Continuous ECG monitoring upon ambulance arrival.',
      'Prepare cardiac catheterization lab.'
    ],
    riskIndicators: [
      'High risk of Myocardial Infarction',
      'Hypertensive crisis threat (165/98 mmHg)',
      'Severe pain scale assessment (9/10)'
    ],
    confidenceScore: 97,
    createdAt: '2026-07-16T08:31:00Z'
  },
  {
    id: 'trg-2',
    intakeFormId: 'int-2',
    urgencyScore: 68,
    severity: 'high',
    emergencyTier: 'Tier 3 - Urgent Review',
    suggestedAction: 'Physical examination required within 2-4 hours. Check for McBurney point tenderness.',
    matchingCases: [
      { caseId: 'hc-204', symptoms: 'RLQ abdominal pain, localized tenderness', diagnosis: 'Early Acute Appendicitis', treatment: 'Laparoscopic appendectomy', similarity: 91 },
      { caseId: 'hc-205', symptoms: 'Lower abdominal pain, cramping', diagnosis: 'Gastroenteritis / Colitis', treatment: 'Hydration, supportive therapy', similarity: 72 }
    ],
    recommendedNextSteps: [
      'Perform abdominal ultrasound or CT scan.',
      'Keep patient NPO (nil per os) in case of surgery.',
      'Monitor white blood cell count.'
    ],
    riskIndicators: [
      'Appendicitis risk in lower right quadrant',
      'Elevated pain index (5/10)'
    ],
    confidenceScore: 89,
    createdAt: '2026-07-15T14:21:00Z'
  }
];

const initialHistory: MedicalHistoryItem[] = [
  { id: 'h-1', date: '2026-07-16', type: 'intake', title: 'Cardiac Emergency Triage', description: 'AI Urgency Score: 94% (Critical). Symptoms: Crushing chest pain.', doctorName: 'Sarah Jenkins', notes: 'Patient stabilized. Transferred for emergency angioplasty.' },
  { id: 'h-2', date: '2026-07-15', type: 'intake', title: 'Abdominal Distress Review', description: 'AI Urgency Score: 68% (High). Symptoms: RLQ abdominal pain.', notes: 'Form submitted. Awaiting physical exam.' },
  { id: 'h-3', date: '2026-06-02', type: 'visit', title: 'Routine Hypertension Follow-up', description: 'Blood pressure checked. Overall stable health.', doctorName: 'Sarah Jenkins', notes: 'Lisinopril dose maintained. Recommended sodium intake reduction.' },
  { id: 'h-4', date: '2026-06-02', type: 'prescription', title: 'Lisinopril 10mg Prescription', description: 'Oral tablet, once daily for 90 days.', doctorName: 'Sarah Jenkins' }
];

const initialAlerts: CriticalAlert[] = [
  {
    id: 'alt-1',
    intakeFormId: 'int-1',
    patientName: 'John Doe',
    age: 45,
    urgencyScore: 94,
    emergencyTier: 'Tier 1 - Resuscitation',
    symptoms: 'Crushing chest pain, left arm radiation, cold sweats.',
    vitalsSummary: 'Temp: 98.6°F, BP: 165/98 mmHg, Pulse: 110 bpm',
    time: '2 mins ago',
    status: 'pending',
    smsSent: false,
    smsStatus: 'sent'
  }
];

const initialAppointments: Appointment[] = [
  { id: 'apt-1', patientId: 'usr-1', patientName: 'John Doe', doctorId: 'usr-2', doctorName: 'Dr. Sarah Jenkins', dateTime: '2026-07-17T10:00:00Z', type: 'follow-up', status: 'upcoming', notes: 'Review post-cardiac assessment results.' }
];

const initialAuditLogs: AuditLog[] = [
  { id: 'log-1', timestamp: '2026-07-16T10:30:00Z', userId: 'usr-3', userName: 'Alex Mercer', userRole: 'admin', action: 'SYSTEM_CHECK', details: 'Automated database and storage usage checks completed.', ipAddress: '192.168.1.5' },
  { id: 'log-2', timestamp: '2026-07-16T08:35:00Z', userId: 'usr-2', userName: 'Sarah Jenkins', userRole: 'doctor', action: 'ALERT_TRIGGERED', details: 'Critical alert generated for patient John Doe.', ipAddress: '192.168.1.12' }
];

export const mockHttpInterceptor: HttpInterceptorFn = (req, next) => {
  const url = req.url;
  const method = req.method;

  // Check if it's an API request
  if (!url.startsWith('/api/')) {
    return next(req);
  }

  // Load latest state
  let users = getDb<User[]>('users', initialUsers);
  let intakes = getDb<IntakeForm[]>('intakes', initialIntakes);
  let triageResults = getDb<TriageResult[]>('triageResults', initialTriageResults);
  let history = getDb<MedicalHistoryItem[]>('history', initialHistory);
  let alerts = getDb<CriticalAlert[]>('alerts', initialAlerts);
  let appointments = getDb<Appointment[]>('appointments', initialAppointments);
  let auditLogs = getDb<AuditLog[]>('auditLogs', initialAuditLogs);

  let responseBody: any;
  let status = 200;

  // 1. Authentication Endpoints
  if (url === '/api/auth/login' && method === 'POST') {
    const body = req.body as any;
    const email = body.email;
    let foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());

    if (!foundUser) {
      // Create user automatically to prevent blocked tests
      const role = email.includes('doctor') ? 'doctor' : email.includes('admin') ? 'admin' : 'patient';
      const name = email.split('@')[0];
      const firstName = name.charAt(0).toUpperCase() + name.slice(1);
      foundUser = {
        id: `usr-${Date.now()}`,
        email: email,
        firstName: firstName,
        lastName: 'Demo',
        role: role,
        phoneNumber: '+1 (555) 555-5555',
        createdAt: new Date().toISOString()
      };
      if (role === 'doctor') {
        foundUser.specialty = 'General Practice';
        foundUser.clinicName = 'TeleHealth Clinic';
      }
      users.push(foundUser);
      saveDb('users', users);
    }

    responseBody = {
      token: 'mock-jwt-token-' + Math.random().toString(36).substring(2),
      user: foundUser
    };

    // Add Audit Log
    auditLogs.unshift({
      id: `log-${Date.now()}`,
      timestamp: new Date().toISOString(),
      userId: foundUser.id,
      userName: `${foundUser.firstName} ${foundUser.lastName}`,
      userRole: foundUser.role,
      action: 'USER_LOGIN',
      details: `Successful login as ${foundUser.role}.`,
      ipAddress: '127.0.0.1'
    });
    saveDb('auditLogs', auditLogs);

  } else if (url === '/api/auth/register' && method === 'POST') {
    const body = req.body as any;
    const newUser: User = {
      id: `usr-${Date.now()}`,
      email: body.email,
      firstName: body.firstName,
      lastName: body.lastName,
      role: body.role,
      phoneNumber: body.phoneNumber,
      createdAt: new Date().toISOString()
    };
    if (body.role === 'doctor') {
      newUser.specialty = body.specialty || 'General Medicine';
      newUser.clinicName = 'TeleHealth General';
    }

    users.push(newUser);
    saveDb('users', users);

    responseBody = {
      token: 'mock-jwt-token-' + Math.random().toString(36).substring(2),
      user: newUser
    };
  } else if (url === '/api/auth/forgot-password' && method === 'POST') {
    responseBody = { message: 'OTP verification code has been dispatched.' };
  } else if (url === '/api/auth/verify-otp' && method === 'POST') {
    const body = req.body as any;
    const email = body.email;
    const user = users.find(u => u.email.toLowerCase() === email.toLowerCase()) || users[0];
    responseBody = {
      token: 'mock-jwt-token-verified',
      user: user
    };

  // 2. Intake Form Endpoints
  } else if (url === '/api/intake' && method === 'POST') {
    const body = req.body as any;
    const intakeId = `int-${Date.now()}`;
    const triageId = `trg-${Date.now()}`;

    // Determine Urgency and Severity based on Pain Scale and Vitals
    const pain = body.vitals?.painScale || 5;
    const bpSys = body.vitals?.bloodPressureSys || 120;
    const hr = body.vitals?.pulseRate || 75;
    const temp = body.vitals?.temperature || 98.6;

    let severity: 'low' | 'medium' | 'high' | 'critical' = 'low';
    let urgencyScore = 30;
    let emergencyTier = 'Tier 5 - Non-Urgent';
    let suggestedAction = 'Schedule a standard video consultation or visit your local clinic.';

    if (pain >= 8 || bpSys >= 160 || hr >= 110 || temp >= 103) {
      severity = 'critical';
      urgencyScore = 85 + Math.floor(Math.random() * 15);
      emergencyTier = 'Tier 1 - Resuscitation / Emergent';
      suggestedAction = 'Seek immediate emergency medical attention or dial 911.';
    } else if (pain >= 6 || bpSys >= 140 || hr >= 95 || temp >= 101) {
      severity = 'high';
      urgencyScore = 65 + Math.floor(Math.random() * 19);
      emergencyTier = 'Tier 3 - Urgent Review';
      suggestedAction = 'Schedule an urgent care consultation within the next 2-4 hours.';
    } else if (pain >= 4 || bpSys >= 130 || hr >= 85) {
      severity = 'medium';
      urgencyScore = 45 + Math.floor(Math.random() * 19);
      emergencyTier = 'Tier 4 - Less Urgent';
      suggestedAction = 'Schedule a primary care appointment within 24-48 hours.';
    }

    const newIntake: IntakeForm = {
      id: intakeId,
      patientId: body.patientId || 'usr-1',
      patientName: body.patientName || 'John Doe',
      age: body.age || 35,
      gender: body.gender || 'male',
      phoneNumber: body.phoneNumber || '+1 (555) 123-4567',
      medicalHistory: body.medicalHistory || 'No reported background conditions.',
      symptoms: body.symptoms,
      duration: body.duration,
      vitals: {
        temperature: temp,
        bloodPressureSys: bpSys,
        bloodPressureDias: body.vitals?.bloodPressureDias || 80,
        pulseRate: hr,
        painScale: pain,
        severity: severity
      },
      attachments: body.attachments || [],
      images: body.images || [],
      voiceUrl: body.voiceUrl || '',
      status: severity === 'critical' ? 'critical' : 'pending',
      triageResultId: triageId,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString()
    };

    intakes.push(newIntake);
    saveDb('intakes', intakes);

    // Create AI Triage Result
    const riskIndicatorsList = [];
    if (pain >= 7) riskIndicatorsList.push(`Elevated pain index rating (${pain}/10)`);
    if (bpSys >= 150) riskIndicatorsList.push(`Potential hypertensive state (${bpSys} mmHg Sys)`);
    if (hr >= 100) riskIndicatorsList.push(`Tachycardia detected (${hr} bpm)`);
    if (temp >= 101) riskIndicatorsList.push(`Hyperthermia / fever warning (${temp}°F)`);
    if (riskIndicatorsList.length === 0) {
      riskIndicatorsList.push('General somatic symptoms reported');
    }

    const nextSteps = severity === 'critical'
      ? ['Call 911 or head to the nearest ER.', 'Keep a log of evolving symptoms.', 'Stay calm and restrict physical strain.']
      : ['Monitor vitals hourly.', 'Rest and maintain hydration.', 'Consult a general physician if symptoms persist.'];

    const newTriageResult: TriageResult = {
      id: triageId,
      intakeFormId: intakeId,
      urgencyScore: urgencyScore,
      severity: severity,
      emergencyTier: emergencyTier,
      suggestedAction: suggestedAction,
      matchingCases: [
        { caseId: 'hc-909', symptoms: body.symptoms.substring(0, 40) + '...', diagnosis: severity === 'critical' ? 'Acute inflammatory response / cardiac distress' : 'Symptomatic distress syndrome', treatment: 'Supportive care, professional diagnostics', similarity: 82 + Math.floor(Math.random() * 15) }
      ],
      recommendedNextSteps: nextSteps,
      riskIndicators: riskIndicatorsList,
      confidenceScore: 80 + Math.floor(Math.random() * 18),
      createdAt: new Date().toISOString()
    };

    triageResults.push(newTriageResult);
    saveDb('triageResults', triageResults);

    // Create Critical Alert if critical
    if (severity === 'critical') {
      const newAlert: CriticalAlert = {
        id: `alt-${Date.now()}`,
        intakeFormId: intakeId,
        patientName: newIntake.patientName,
        age: newIntake.age,
        urgencyScore: urgencyScore,
        emergencyTier: emergencyTier,
        symptoms: newIntake.symptoms,
        vitalsSummary: `Temp: ${temp}°F, BP: ${bpSys}/${newIntake.vitals.bloodPressureDias} mmHg, Pulse: ${hr} bpm`,
        time: 'Just now',
        status: 'pending',
        smsSent: false
      };
      alerts.unshift(newAlert);
      saveDb('alerts', alerts);
    }

    // Add Patient History Log
    history.unshift({
      id: `h-${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      type: 'intake',
      title: `Intake Submission: ${severity.toUpperCase()}`,
      description: `Symptoms: ${body.symptoms.substring(0, 60)}... AI score: ${urgencyScore}%`,
      notes: `Urgent recommendation: ${suggestedAction}`
    });
    saveDb('history', history);

    responseBody = newIntake;

  } else if (url === '/api/intake/history' && method === 'GET') {
    responseBody = history;

  } else if (url === '/api/patient/profile' && method === 'POST') {
    const body = req.body as any;
    responseBody = body;

  // 3. Doctor Endpoints
  } else if (url === '/api/doctor/dashboard' && method === 'GET') {
    const stats: DoctorDashboardStats = {
      todayPatients: intakes.filter(i => i.createdAt.startsWith('2026-07-16') || i.createdAt.startsWith(new Date().toISOString().split('T')[0])).length,
      criticalAlerts: alerts.filter(a => a.status === 'pending').length,
      pendingReviews: intakes.filter(i => i.status === 'pending' || i.status === 'critical').length,
      completedReviews: intakes.filter(i => i.status === 'reviewed').length
    };
    responseBody = stats;

  } else if (url === '/api/doctor/patients' && method === 'GET') {
    // Return all patient review requests
    const reviews: PatientReviewRequest[] = intakes.map(i => {
      const triage = triageResults.find(t => t.intakeFormId === i.id) || triageResults[0];
      return {
        id: `rev-${i.id}`,
        intakeForm: i,
        triageResult: triage,
        status: i.status === 'reviewed' ? 'approved' : 'pending'
      };
    });
    responseBody = reviews;

  } else if (url === '/api/doctor/review' && method === 'POST') {
    const body = req.body as any;
    const reviewId = body.id; // Format is 'rev-int-xxxx'
    const intakeId = reviewId.replace('rev-', '');

    // Update intake form status
    intakes = intakes.map(i => {
      if (i.id === intakeId) {
        return { ...i, status: 'reviewed' };
      }
      return i;
    });
    saveDb('intakes', intakes);

    // Remove critical alert if resolved
    alerts = alerts.map(a => {
      if (a.intakeFormId === intakeId) {
        return { ...a, status: 'assigned' };
      }
      return a;
    });
    saveDb('alerts', alerts);

    // Add prescription to timeline history if provided
    if (body.prescription || body.doctorNotes) {
      history.unshift({
        id: `h-${Date.now()}`,
        date: new Date().toISOString().split('T')[0],
        type: body.prescription ? 'prescription' : 'visit',
        title: body.prescription ? 'Prescription Issued' : 'Doctor Notes Updated',
        description: body.prescription ? body.prescription : body.doctorNotes,
        doctorName: 'Dr. Sarah Jenkins',
        notes: body.doctorNotes
      });
      saveDb('history', history);
    }

    responseBody = {
      id: reviewId,
      status: body.status || 'approved',
      doctorNotes: body.doctorNotes,
      prescription: body.prescription
    };

  } else if (url === '/api/doctor/alerts' && method === 'GET') {
    responseBody = alerts;

  } else if (url.match(/\/api\/doctor\/alerts\/[a-zA-Z0-9-]+\/notify/) && method === 'POST') {
    const matches = url.match(/\/api\/doctor\/alerts\/([a-zA-Z0-9-]+)\/notify/);
    const alertId = matches ? matches[1] : '';

    alerts = alerts.map(a => {
      if (a.id === alertId) {
        return { ...a, smsSent: true, smsStatus: 'delivered' };
      }
      return a;
    });
    saveDb('alerts', alerts);

    responseBody = { success: true, status: 'delivered' };

  } else if (url.match(/\/api\/doctor\/alerts\/[a-zA-Z0-9-]+\/assign/) && method === 'POST') {
    const matches = url.match(/\/api\/doctor\/alerts\/([a-zA-Z0-9-]+)\/assign/);
    const alertId = matches ? matches[1] : '';
    const body = req.body as any;

    let updatedAlert: any;
    alerts = alerts.map(a => {
      if (a.id === alertId) {
        updatedAlert = { ...a, status: 'assigned', assignedDoctorId: body.doctorId, assignedDoctorName: body.doctorName };
        return updatedAlert;
      }
      return a;
    });
    saveDb('alerts', alerts);

    responseBody = updatedAlert || {};

  } else if (url === '/api/doctor/appointments' && method === 'GET') {
    responseBody = appointments;

  } else if (url === '/api/doctor/schedule-appointment' && method === 'POST') {
    const body = req.body as any;
    const newApt: Appointment = {
      id: `apt-${Date.now()}`,
      patientId: body.patientId || 'usr-1',
      patientName: body.patientName || 'John Doe',
      doctorId: body.doctorId || 'usr-2',
      doctorName: body.doctorName || 'Dr. Sarah Jenkins',
      dateTime: body.dateTime,
      type: body.type || 'video',
      status: 'upcoming',
      notes: body.notes
    };
    appointments.unshift(newApt);
    saveDb('appointments', appointments);
    responseBody = newApt;

  // 4. AI Triage result lookup
  } else if (url.startsWith('/api/triage/result/') && method === 'GET') {
    const id = url.substring(19);
    const tr = triageResults.find(t => t.id === id || t.intakeFormId === id);
    responseBody = tr || triageResults[0];

  // 5. Admin Dashboard Endpoints
  } else if (url === '/api/admin/dashboard' && method === 'GET') {
    const stats: AdminDashboardStats = {
      totalPatients: users.filter(u => u.role === 'patient').length + 152, // base mock additions
      totalDoctors: users.filter(u => u.role === 'doctor').length + 24,
      todayVisits: appointments.length + 42,
      criticalCases: alerts.filter(a => a.status === 'pending').length,
      storageUsagePct: 68,
      storageUsedGB: 340,
      storageTotalGB: 500
    };
    responseBody = stats;

  } else if (url === '/api/admin/system-health' && method === 'GET') {
    const health: SystemHealth = {
      apiStatus: 'healthy',
      dbStatus: 'healthy',
      aiServiceStatus: 'healthy',
      smsGatewayStatus: 'healthy',
      uptimeDays: 32,
      responseTimeMs: 45
    };
    responseBody = health;

  } else if (url === '/api/admin/users' && method === 'GET') {
    responseBody = users;

  } else if (url.startsWith('/api/admin/users/') && method === 'DELETE') {
    const userId = url.substring(17);
    users = users.filter(u => u.id !== userId);
    saveDb('users', users);
    responseBody = { success: true };

  } else if (url.startsWith('/api/admin/users/') && url.endsWith('/role') && method === 'POST') {
    const userId = url.substring(17, url.length - 5);
    const body = req.body as any;
    let updatedUser: any;
    users = users.map(u => {
      if (u.id === userId) {
        updatedUser = { ...u, role: body.role };
        return updatedUser;
      }
      return u;
    });
    saveDb('users', users);
    responseBody = updatedUser || {};

  } else if (url === '/api/admin/audit-logs' && method === 'GET') {
    responseBody = auditLogs;
  }

  // Handle default fallback response if path not caught
  if (!responseBody) {
    responseBody = { message: 'Mock response not configured for this endpoint.' };
    status = 404;
  }

  // Return simulated delayed HTTP response
  return of(new HttpResponse({ status, body: responseBody })).pipe(delay(450));
};
export type mockHttpInterceptor = typeof mockHttpInterceptor;
