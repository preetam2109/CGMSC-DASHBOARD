import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AamFacilityIndent } from './aam-facility-indent';

describe('AamFacilityIndent', () => {
  let component: AamFacilityIndent;
  let fixture: ComponentFixture<AamFacilityIndent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AamFacilityIndent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AamFacilityIndent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
