export type UserRole = 'patient' | 'doctor' | 'admin';

export interface User {
  id: string;
  email: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  token?: string;
  profilePicture?: string;
  phoneNumber?: string;
  specialty?: string; // For doctors
  clinicName?: string; // For doctors
  createdAt: string;
}

export interface AuthResponse {
  token: string;
  user: User;
}

export interface LoginRequest {
  email: string;
  password?: string;
}

export interface RegisterRequest {
  email: string;
  password?: string;
  firstName: string;
  lastName: string;
  role: UserRole;
  phoneNumber: string;
  specialty?: string;
}
