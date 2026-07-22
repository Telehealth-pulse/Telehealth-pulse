import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TriageResult } from './triage-result';

describe('TriageResult', () => {
  let component: TriageResult;
  let fixture: ComponentFixture<TriageResult>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TriageResult],
    }).compileComponents();

    fixture = TestBed.createComponent(TriageResult);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
