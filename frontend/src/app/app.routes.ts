import { Routes } from '@angular/router';

// ================================
// Layouts
// ================================

import {
  PublicLayoutComponent
} from './layouts/public-layout/public-layout';

import {
  DashboardLayoutComponent
} from './layouts/dashboard-layout/dashboard-layout';


// ================================
// Public Pages
// ================================

import {
  Home
} from './pages/home/home';

import {
  Login
} from './pages/login/login';

import {
  Register
} from './pages/register/register';


// ================================
// Patient Pages
// ================================

import {
  PatientDashboardComponent
} from './pages/patient/dashboard/dashboard';

import {
  IntakeForm
} from './pages/intake/intake-form/intake-form';

import {
  TriageResult
} from './pages/triage/triage-result/triage-result';

import {
  History
} from './pages/history/history/history';

import {
  Profile
} from './pages/profile/profile/profile';


// ================================
// Doctor
// ================================

import {
  Dashboard as DoctorDashboard
} from './pages/doctor/dashboard/dashboard';


// ================================
// Admin
// ================================

import {
  Dashboard as AdminDashboard
} from './pages/admin/dashboard/dashboard';


// ================================
// Routes
// ================================

export const routes: Routes = [

  // ==============================
  // PUBLIC AREA
  // ==============================

  {
    path: '',

    component: PublicLayoutComponent,

    children: [

      {
        path: '',
        component: Home
      },

      {
        path: 'login',
        component: Login
      },

      {
        path: 'register',
        component: Register
      }

    ]
  },


  // ==============================
  // DASHBOARD AREA
  // ==============================

  {
    path: '',

    component: DashboardLayoutComponent,

    children: [

      // Patient

      {
        path: 'patient-dashboard',
        component: PatientDashboardComponent
      },

      {
        path: 'intake',
        component: IntakeForm
      },

      {
        path: 'triage',
        component: TriageResult
      },

      {
        path: 'history',
        component: History
      },

      {
        path: 'profile',
        component: Profile
      },


      // Doctor

      {
        path: 'doctor-dashboard',
        component: DoctorDashboard
      },


      // Admin

      {
        path: 'admin-dashboard',
        component: AdminDashboard
      }

    ]

  },


  // ==============================
  // FALLBACK
  // ==============================

  {
    path: '**',

    redirectTo: ''
  }

];