export interface HistoricalCaseMatch {
  caseId: string;
  symptoms: string;
  diagnosis: string;
  treatment: string;
  similarity: number; // percentage (e.g. 92)
}

export interface TriageResult {
  id: string;
  intakeFormId: string;
  urgencyScore: number; // 0 - 100
  severity: 'low' | 'medium' | 'high' | 'critical';
  emergencyTier: string; // e.g. "Tier 1 - Resuscitation"
  suggestedAction: string; // e.g. "Direct to emergency department immediately"
  matchingCases: HistoricalCaseMatch[];
  recommendedNextSteps: string[];
  riskIndicators: string[];
  confidenceScore: number; // e.g. 95
  createdAt: string;
}
