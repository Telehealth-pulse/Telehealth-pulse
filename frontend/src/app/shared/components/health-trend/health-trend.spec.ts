import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HealthTrend } from './health-trend';

describe('HealthTrend', () => {
  let component: HealthTrend;
  let fixture: ComponentFixture<HealthTrend>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HealthTrend],
    }).compileComponents();

    fixture = TestBed.createComponent(HealthTrend);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
