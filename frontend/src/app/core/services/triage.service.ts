import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { TriageResult } from '../models/triage.models';

@Injectable({
  providedIn: 'root'
})
export class TriageService {
  private readonly http = inject(HttpClient);

  analyzeTriage(intakeFormId: string): Observable<TriageResult> {
    return this.http.post<TriageResult>('/api/triage/analyze', { intakeFormId });
  }

  getTriageResult(id: string): Observable<TriageResult> {
    return this.http.get<TriageResult>(`/api/triage/result/${id}`);
  }
}
