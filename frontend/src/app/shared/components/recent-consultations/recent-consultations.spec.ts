import { ComponentFixture, TestBed } from '@angular/core/testing';

import { RecentConsultations } from './recent-consultations';

describe('RecentConsultations', () => {
  let component: RecentConsultations;
  let fixture: ComponentFixture<RecentConsultations>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [RecentConsultations],
    }).compileComponents();

    fixture = TestBed.createComponent(RecentConsultations);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
