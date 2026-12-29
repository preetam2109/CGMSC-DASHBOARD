import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DhsAamShcFacilitiesDeliveryReceipt } from './dhs-aam-shc-facilities-delivery-receipt';

describe('DhsAamShcFacilitiesDeliveryReceipt', () => {
  let component: DhsAamShcFacilitiesDeliveryReceipt;
  let fixture: ComponentFixture<DhsAamShcFacilitiesDeliveryReceipt>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DhsAamShcFacilitiesDeliveryReceipt],
    }).compileComponents();

    fixture = TestBed.createComponent(DhsAamShcFacilitiesDeliveryReceipt);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and hide spinner on OAC_LOADED message', () => {
    expect(component).toBeTruthy();
    expect(component.loading).toBeTrue();

    const iframe = fixture.nativeElement.querySelector('iframe.oac_embedding_iframe');
    const srcdoc = iframe?.getAttribute('srcdoc') || '';
    expect(srcdoc).toContain('project-path="/@Catalog/users/sm.cgmsc@gmail.com/aam\\/shc"');
    expect(srcdoc).toContain('active-tab-id="snapshot!canvas!2"');

    window.dispatchEvent(new MessageEvent('message', { data: 'OAC_LOADED' }));
    expect(component.loading).toBeFalse();
  });
});
