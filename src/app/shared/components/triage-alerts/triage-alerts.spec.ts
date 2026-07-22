import { ComponentFixture, TestBed } from '@angular/core/testing';

import { TriageAlerts } from './triage-alerts';

describe('TriageAlerts', () => {
  let component: TriageAlerts;
  let fixture: ComponentFixture<TriageAlerts>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TriageAlerts],
    }).compileComponents();

    fixture = TestBed.createComponent(TriageAlerts);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
