import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IntakeForm, MedicalHistoryItem } from '../models/patient.models';

@Injectable({
  providedIn: 'root'
})
export class IntakeService {
  private readonly http = inject(HttpClient);
  private readonly DRAFT_KEY = 'telehealth_intake_draft';

  saveDraft(draft: Partial<IntakeForm>): void {
    localStorage.setItem(this.DRAFT_KEY, JSON.stringify(draft));
  }

  getDraft(): Partial<IntakeForm> | null {
    const saved = localStorage.getItem(this.DRAFT_KEY);
    return saved ? JSON.parse(saved) : null;
  }

  clearDraft(): void {
    localStorage.removeItem(this.DRAFT_KEY);
  }

  submitIntake(form: Partial<IntakeForm>): Observable<IntakeForm> {
    return this.http.post<IntakeForm>('/api/intake', form);
  }

  getHistory(): Observable<MedicalHistoryItem[]> {
    return this.http.get<MedicalHistoryItem[]>('/api/intake/history');
  }
}
