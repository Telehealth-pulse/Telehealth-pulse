import { ComponentFixture, TestBed } from '@angular/core/testing';

import { HealthScore } from './health-score';

describe('HealthScore', () => {
  let component: HealthScore;
  let fixture: ComponentFixture<HealthScore>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [HealthScore],
    }).compileComponents();

    fixture = TestBed.createComponent(HealthScore);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
