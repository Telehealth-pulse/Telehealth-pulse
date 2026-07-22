import { ComponentFixture, TestBed } from '@angular/core/testing';

import { CriticalPatients } from './critical-patients';

describe('CriticalPatients', () => {
  let component: CriticalPatients;
  let fixture: ComponentFixture<CriticalPatients>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [CriticalPatients],
    }).compileComponents();

    fixture = TestBed.createComponent(CriticalPatients);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
