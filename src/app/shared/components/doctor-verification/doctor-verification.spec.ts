import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DoctorVerification } from './doctor-verification';

describe('DoctorVerification', () => {
  let component: DoctorVerification;
  let fixture: ComponentFixture<DoctorVerification>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DoctorVerification],
    }).compileComponents();

    fixture = TestBed.createComponent(DoctorVerification);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
