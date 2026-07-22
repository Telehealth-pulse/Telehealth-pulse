import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AiTriageAnalytics } from './ai-triage-analytics';

describe('AiTriageAnalytics', () => {
  let component: AiTriageAnalytics;
  let fixture: ComponentFixture<AiTriageAnalytics>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AiTriageAnalytics],
    }).compileComponents();

    fixture = TestBed.createComponent(AiTriageAnalytics);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
