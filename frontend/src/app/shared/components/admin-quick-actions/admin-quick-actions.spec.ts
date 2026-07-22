import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AdminQuickActions } from './admin-quick-actions';

describe('AdminQuickActions', () => {
  let component: AdminQuickActions;
  let fixture: ComponentFixture<AdminQuickActions>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AdminQuickActions],
    }).compileComponents();

    fixture = TestBed.createComponent(AdminQuickActions);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
