import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import * as XLSX from 'xlsx';

import { AamFacilityIndentComponent } from './aam-facility-indent.component';

describe('AamFacilityIndentComponent', () => {
  let component: AamFacilityIndentComponent;
  let fixture: ComponentFixture<AamFacilityIndentComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AamFacilityIndentComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(AamFacilityIndentComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    fixture.destroy();
    httpMock.verify();
  });

  it('should fetch drilldown data via ApiService, filter records, and compute KPIs', () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();

    const req = httpMock.expectOne(
      'https://dpdmis.in/AAMAPIMR/api/AAMAdmin/KPIFacWiseDrillDown'
    );
    expect(req.request.method).toBe('GET');

    req.flush([
      {
        districtid: 1,
        districtname: 'Raipur',
        blockname: 'Dharsiwa',
        facilityid: 101,
        facilityname: 'SHC A',
        nosdrugsopstock: 20,
        nosindent: 5,
        nositemsindented: 12,
        nosreceipt: 4,
        nositemsreceipts: 10,
        receiptdate: '2026-12-20T00:00:00',
      },
      {
        districtid: 2,
        districtname: 'Durg',
        blockName: 'Patan',
        facilityid: 202,
        facilityname: 'SHC B',
        nosdrugsopstock: 15,
        nosindent: 3,
        nositemsindented: 8,
        nosreceipt: 2,
        nositemsreceipts: 6,
        receiptdate: '22-12-2026',
      },
    ]);

    expect(component.allData.length).toBe(2);
    expect(component.totalFacilities).toBe(2);
    expect(component.openingStockDrugs).toBe(35);
    expect(component.totalIndents).toBe(8);
    expect(component.itemsIndented).toBe(20);
    expect(component.totalReceipts).toBe(6);
    expect(component.itemsReceived).toBe(16);

    component.lastUpdated = new Date(2026, 11, 24, 13, 1, 30);
    fixture.detectChanges();
    const refreshText = fixture.nativeElement
      .querySelector('.refresh-bar span')
      ?.textContent?.replace(/\s+/g, ' ')
      .trim();
    expect(refreshText).toBe('Last Updated: 24/12/2026 1:01 PM');

    const tableHeaderEl = fixture.nativeElement.querySelector('.table-header');
    expect(tableHeaderEl?.querySelector('h3')?.textContent?.trim()).toBe(
      'District-wise Facility & Indent Details'
    );
    expect(tableHeaderEl?.querySelector('p')).toBeNull();

    const headerCells = Array.from(
      fixture.nativeElement.querySelectorAll('table thead th') as NodeListOf<HTMLElement>
    ).map((th) => th.textContent?.trim());
    expect(headerCells).toEqual([
      'S. No.',
      'District',
      'Facility',
      'Opening Stock Drugs',
      'Indents',
      'Items Indented',
      'Receipts',
      'Items Received',
    ]);

    const firstRowCells = Array.from(
      fixture.nativeElement.querySelectorAll('table tbody tr:first-child td') as NodeListOf<HTMLElement>
    );
    const thEls = Array.from(
      fixture.nativeElement.querySelectorAll('table thead th') as NodeListOf<HTMLElement>
    );
    [0, 3, 4, 5, 6, 7].forEach((colIdx) => {
      expect(getComputedStyle(thEls[colIdx]).textAlign).toBe('center');
      expect(getComputedStyle(firstRowCells[colIdx]).textAlign).toBe('center');
    });
    [1, 2].forEach((colIdx) => {
      expect(getComputedStyle(thEls[colIdx]).textAlign).toBe('left');
      expect(getComputedStyle(firstRowCells[colIdx]).textAlign).toBe('left');
    });

    const writeSpy = spyOn<any>(component, 'writeExcelFile').and.stub();
    component.exportToExcel();
    expect(writeSpy).toHaveBeenCalledTimes(1);
    const [workbook, fileName] = writeSpy.calls.mostRecent().args;
    expect(fileName).toBe('AAM_Facility_Indent.xlsx');
    expect(workbook.SheetNames).toEqual(['AAM Facility Indent']);
    const sheetRows = XLSX.utils.sheet_to_json(
      workbook.Sheets['AAM Facility Indent'],
      { header: 1 }
    ) as unknown[][];
    expect(sheetRows.length).toBe(4);
    expect(sheetRows[0]).toEqual([
      'S. No.',
      'District',
      'Facility',
      'Opening Stock Drugs',
      'Indents',
      'Items Indented',
      'Receipts',
      'Items Received',
    ]);
    expect(sheetRows[1]).toEqual([1, 'Raipur', 'SHC A', 20, 5, 12, 4, 10]);
    expect(sheetRows[3]).toEqual(['', 'TOTAL', '', 35, 8, 20, 6, 16]);

    component.selectedDistrict = '1';
    component.updateFacilities();
    expect(component.filteredData.length).toBe(1);
    expect(component.facilities.length).toBe(1);
    expect(component.totalFacilities).toBe(1);

    component.resetFilters();
    expect(component.filteredData.length).toBe(2);
    expect(component.selectedDistrict).toBe('');
    expect(component.selectedFacility).toBe('');
  });
});
