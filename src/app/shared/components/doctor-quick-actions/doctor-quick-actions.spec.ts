import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorQuickActions } from './doctor-quick-actions';

describe('DoctorQuickActions', () => {
  let component: DoctorQuickActions;
  let fixture: ComponentFixture<DoctorQuickActions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorQuickActions],
    }).compileComponents();

    fixture = TestBed.createComponent(DoctorQuickActions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
