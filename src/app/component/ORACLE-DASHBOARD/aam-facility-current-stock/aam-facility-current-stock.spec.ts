import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AamFacilityCurrentStock } from './aam-facility-current-stock';

describe('AamFacilityCurrentStock', () => {
  let component: AamFacilityCurrentStock;
  let fixture: ComponentFixture<AamFacilityCurrentStock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AamFacilityCurrentStock]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AamFacilityCurrentStock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
