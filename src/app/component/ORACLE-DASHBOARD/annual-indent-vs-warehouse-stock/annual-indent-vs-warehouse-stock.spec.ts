import { ComponentFixture, TestBed } from '@angular/core/testing';
import { AnnualIndentVsWarehouseStock } from './annual-indent-vs-warehouse-stock';

describe('AnnualIndentVsWarehouseStock', () => {
  let component: AnnualIndentVsWarehouseStock;
  let fixture: ComponentFixture<AnnualIndentVsWarehouseStock>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AnnualIndentVsWarehouseStock],
    }).compileComponents();

    fixture = TestBed.createComponent(AnnualIndentVsWarehouseStock);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create and hide spinner on OAC_LOADED message', () => {
    expect(component).toBeTruthy();
    expect(component.loading).toBeTrue();

    const iframe = fixture.nativeElement.querySelector('iframe.oac_embedding_iframe');
    const srcdoc = iframe?.getAttribute('srcdoc') || '';
    expect(srcdoc).toContain(
      'project-path="/@Catalog/users/sm.cgmsc@gmail.com/Drugs_Data_PushScop_Analysis"'
    );
    expect(srcdoc).toContain('active-tab-id="snapshot!canvas!1"');

    window.dispatchEvent(new MessageEvent('message', { data: 'OAC_LOADED' }));
    expect(component.loading).toBeFalse();
  });
});
