import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ContractApplyDetails } from './contract-apply-details';

describe('ContractApplyDetails', () => {
  let component: ContractApplyDetails;
  let fixture: ComponentFixture<ContractApplyDetails>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ContractApplyDetails]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ContractApplyDetails);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
