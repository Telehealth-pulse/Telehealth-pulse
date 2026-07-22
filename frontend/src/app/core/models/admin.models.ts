export interface AdminDashboardStats {
  totalPatients: number;
  totalDoctors: number;
  todayVisits: number;
  criticalCases: number;
  storageUsagePct: number; // e.g. 64%
  storageUsedGB: number;
  storageTotalGB: number;
}

export interface SystemHealth {
  apiStatus: 'healthy' | 'degraded' | 'down';
  dbStatus: 'healthy' | 'degraded' | 'down';
  aiServiceStatus: 'healthy' | 'degraded' | 'down';
  smsGatewayStatus: 'healthy' | 'degraded' | 'down';
  uptimeDays: number;
  responseTimeMs: number;
}

export interface AuditLog {
  id: string;
  timestamp: string;
  userId: string;
  userName: string;
  userRole: string;
  action: string;
  details: string;
  ipAddress: string;
}
