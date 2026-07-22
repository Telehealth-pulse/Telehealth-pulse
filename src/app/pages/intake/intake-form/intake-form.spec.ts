import { ComponentFixture, TestBed } from '@angular/core/testing';

import { IntakeForm } from './intake-form';

describe('IntakeForm', () => {
  let component: IntakeForm;
  let fixture: ComponentFixture<IntakeForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [IntakeForm],
    }).compileComponents();

    fixture = TestBed.createComponent(IntakeForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
