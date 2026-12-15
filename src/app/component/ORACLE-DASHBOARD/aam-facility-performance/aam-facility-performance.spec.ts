import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AamFacilityPerformance } from './aam-facility-performance';

describe('AamFacilityPerformance', () => {
  let component: AamFacilityPerformance;
  let fixture: ComponentFixture<AamFacilityPerformance>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AamFacilityPerformance]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AamFacilityPerformance);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
