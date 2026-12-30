import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import * as XLSX from 'xlsx';

import { Aamfacilityperformance } from './aamfacilityperformance';

describe('Aamfacilityperformance', () => {
  let component: Aamfacilityperformance;
  let fixture: ComponentFixture<Aamfacilityperformance>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Aamfacilityperformance],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(Aamfacilityperformance);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    fixture.destroy();
    httpMock.verify();
  });

  it('should create, load totals, and build Excel export workbook', fakeAsync(() => {
    fixture.detectChanges();
    expect(component).toBeTruthy();

    tick(0);

    const req = httpMock.expectOne(
      'https://dpdmis.in/AAMAPIMR/api/AAMAdmin/AAMHealthPerformance'
    );
    expect(req.request.method).toBe('GET');

    req.flush([
      {
        districtid: 1,
        districtname: 'Raipur',
        nooffac: 10,
        noofop: 8,
        nosindentwh: 5,
        nosfacilityreceipt: 4,
      },
    ]);

    expect(component.districtData.length).toBe(1);
    expect(component.totalFacilities).toBe(10);
    expect(component.totalOpeningStock).toBe(8);
    expect(component.totalIndentWarehouse).toBe(5);
    expect(component.totalWarehouseReceipts).toBe(4);
    expect(component.loading).toBeFalse();

    component.lastUpdated = new Date(2026, 11, 24, 12, 3, 45);
    fixture.detectChanges();
    const refreshText = fixture.nativeElement
      .querySelector('.refresh-bar span')
      ?.textContent?.replace(/\s+/g, ' ')
      .trim();
    expect(refreshText).toBe('Last Updated: 24-12-2026 12:03 PM');
    expect(fixture.nativeElement.querySelector('.refresh-bar .export-btn')).toBeNull();
    expect(fixture.nativeElement.querySelector('.table-container .export-btn')).not.toBeNull();

    const writeSpy = spyOn<any>(component, 'writeExcelFile').and.stub();
    component.exportToExcel();
    expect(writeSpy).toHaveBeenCalledTimes(1);
    const [workbook, fileName] = writeSpy.calls.mostRecent().args;
    expect(fileName).toBe('AAM_Facility_Performance.xlsx');
    expect(workbook.SheetNames).toEqual(['AAM Facility Performance']);
    const sheetRows = XLSX.utils.sheet_to_json(
      workbook.Sheets['AAM Facility Performance'],
      { header: 1 }
    ) as unknown[][];
    expect(sheetRows.length).toBe(3);
    expect(sheetRows[1]).toEqual([1, 'Raipur', 10, 8, 5, 4]);
    expect(sheetRows[2]).toEqual(['', 'TOTAL', 10, 8, 5, 4]);

    component.refreshData();
    const refreshReq = httpMock.expectOne(
      'https://dpdmis.in/AAMAPIMR/api/AAMAdmin/AAMHealthPerformance'
    );
    refreshReq.flush([]);
    expect(component.districtData.length).toBe(0);
    expect(component.totalFacilities).toBe(0);

    writeSpy.calls.reset();
    component.exportToExcel();
    expect(writeSpy).not.toHaveBeenCalled();

    component.ngOnDestroy();
  }));
});
