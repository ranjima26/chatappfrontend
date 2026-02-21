import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Dashboardhome } from './dashboardhome';

describe('Dashboardhome', () => {
  let component: Dashboardhome;
  let fixture: ComponentFixture<Dashboardhome>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      declarations: [Dashboardhome]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Dashboardhome);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
