import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SimulatorDashboard } from './simulator-dashboard';

describe('SimulatorDashboard', () => {
  let component: SimulatorDashboard;
  let fixture: ComponentFixture<SimulatorDashboard>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SimulatorDashboard],
    }).compileComponents();

    fixture = TestBed.createComponent(SimulatorDashboard);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
