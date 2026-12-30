import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideHttpClient } from '@angular/common/http';
import {
  HttpTestingController,
  provideHttpClientTesting,
} from '@angular/common/http/testing';
import * as XLSX from 'xlsx';

import { AamFacilityStockPositionComponent } from './aam-facility-stock-position.component';

describe('AamFacilityStockPositionComponent', () => {
  let component: AamFacilityStockPositionComponent;
  let fixture: ComponentFixture<AamFacilityStockPositionComponent>;
  let httpMock: HttpTestingController;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AamFacilityStockPositionComponent],
      providers: [provideHttpClient(), provideHttpClientTesting()],
    }).compileComponents();

    fixture = TestBed.createComponent(AamFacilityStockPositionComponent);
    component = fixture.componentInstance;
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    fixture.destroy();
    httpMock.verify();
  });

  it('should load facility stock data, compute KPIs, filter records, and export Excel', async () => {
    fixture.detectChanges();
    expect(component).toBeTruthy();

    const req = httpMock.expectOne(
      'https://dpdmis.in/AAMAPIMR/api/AAMAdmin/getFacilityItemWiseStock?distId=0&facId=0&itemId=0'
    );
    expect(req.request.method).toBe('GET');

    req.flush([
      {
        districtid: 1,
        districtname: 'Raipur',
        locationid: 10,
        locationname: 'Dharsiwa',
        facilityid: 101,
        facilityname: 'SHC A',
        itemcode: 'D001',
        categoryname: 'Drugs',
        itemtypename: 'Tablet',
        itemname: 'Paracetamol',
        strengtH1: '500mg',
        edltype: 'EDL',
        readyforissue: 150,
        itemid: 501,
      },
      {
        districtId: 2,
        districtName: 'Durg',
        blockId: 20,
        blockName: 'Patan',
        facilityId: 202,
        facilityName: 'SHC B',
        code: 'D002',
        categoryName: 'Consumables',
        itemType: 'Syrup',
        itemName: 'Cough Syrup',
        strength1: '100ml',
        edlType: 'Non-EDL',
        readyforissue: 50,
        itemId: 502,
      },
    ]);

    expect(component.allData.length).toBe(2);
    expect(component.totalFacilities).toBe(2);
    expect(component.totalItems).toBe(2);
    expect(component.totalCurrentStock).toBe(200);

    component.selectedDistrict = '1';
    component.onDistrictChange();
    expect(component.filteredData.length).toBe(1);
    expect(component.blocks).toEqual(['Dharsiwa']);
    expect(component.totalCurrentStock).toBe(150);

    fixture.detectChanges();
    const districtSelect = fixture.nativeElement.querySelector(
      'select[name="selectedDistrict"]'
    ) as HTMLSelectElement;
    const blockSelect = fixture.nativeElement.querySelector(
      'select[name="selectedBlock"]'
    ) as HTMLSelectElement;
    const facilitySelect = fixture.nativeElement.querySelector(
      'select[name="selectedFacility"]'
    ) as HTMLSelectElement;

    districtSelect.value = '2';
    districtSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(component.selectedDistrict).toBe('2');
    expect(districtSelect.options[districtSelect.selectedIndex]?.text.trim()).toBe('Durg');

    blockSelect.value = 'Patan';
    blockSelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(component.selectedBlock).toBe('Patan');
    expect(blockSelect.options[blockSelect.selectedIndex]?.text.trim()).toBe('Patan');

    facilitySelect.value = '202';
    facilitySelect.dispatchEvent(new Event('change'));
    fixture.detectChanges();
    expect(component.selectedFacility).toBe('202');
    expect(facilitySelect.options[facilitySelect.selectedIndex]?.text.trim()).toBe('SHC B');
    expect(districtSelect.options[districtSelect.selectedIndex]?.text.trim()).toBe('Durg');
    expect(blockSelect.options[blockSelect.selectedIndex]?.text.trim()).toBe('Patan');

    const categorySelect = fixture.nativeElement.querySelector(
      'select[name="selectedCategory"]'
    ) as HTMLSelectElement;
    const itemTypeSelect = fixture.nativeElement.querySelector(
      'select[name="selectedItemType"]'
    ) as HTMLSelectElement;
    const edlTypeSelect = fixture.nativeElement.querySelector(
      'select[name="selectedEdlType"]'
    ) as HTMLSelectElement;
    const searchInput = fixture.nativeElement.querySelector(
      'input[name="searchItem"]'
    ) as HTMLInputElement;

    categorySelect.value = 'Consumables';
    categorySelect.dispatchEvent(new Event('change'));
    itemTypeSelect.value = 'Syrup';
    itemTypeSelect.dispatchEvent(new Event('change'));
    edlTypeSelect.value = 'Non-EDL';
    edlTypeSelect.dispatchEvent(new Event('change'));
    searchInput.value = 'D002';
    searchInput.dispatchEvent(new Event('input'));
    fixture.detectChanges();

    expect(component.filteredData.length).toBe(1);
    expect(categorySelect.value).toBe('Consumables');
    expect(itemTypeSelect.value).toBe('Syrup');
    expect(edlTypeSelect.value).toBe('Non-EDL');
    expect(searchInput.value).toBe('D002');

    const resetBtn = fixture.nativeElement.querySelector('.reset-btn') as HTMLButtonElement;
    resetBtn.click();
    fixture.detectChanges();
    await fixture.whenStable();
    fixture.detectChanges();

    expect(component.selectedDistrict).toBe('');
    expect(component.selectedBlock).toBe('');
    expect(component.selectedFacility).toBe('');
    expect(component.selectedCategory).toBe('');
    expect(component.selectedItemType).toBe('');
    expect(component.selectedEdlType).toBe('');
    expect(component.searchItem).toBe('');
    expect(districtSelect.value).toBe('');
    expect(blockSelect.value).toBe('');
    expect(facilitySelect.value).toBe('');
    expect(categorySelect.value).toBe('');
    expect(itemTypeSelect.value).toBe('');
    expect(edlTypeSelect.value).toBe('');
    expect(searchInput.value).toBe('');
    expect(component.filteredData.length).toBe(2);

    component.resetFilters();
    expect(component.filteredData.length).toBe(2);
    expect(component.itemOptions).toEqual([
      'D001 - Paracetamol',
      'D002 - Cough Syrup',
    ]);
    fixture.detectChanges();
    const datalistOptions = Array.from(
      fixture.nativeElement.querySelectorAll(
        '#itemSearchOptions option'
      ) as NodeListOf<HTMLOptionElement>
    ).map((opt) => opt.value);
    expect(datalistOptions).toEqual([
      'D001 - Paracetamol',
      'D002 - Cough Syrup',
    ]);

    component.searchItem = 'D001 - Paracetamol';
    component.applyFilters();
    expect(component.filteredData.length).toBe(1);
    expect(component.filteredData[0].itemName).toBe('Paracetamol');

    component.searchItem = 'D002';
    component.applyFilters();
    expect(component.filteredData.length).toBe(1);
    expect(component.filteredData[0].itemName).toBe('Cough Syrup');

    component.resetFilters();
    component.lastUpdated = new Date(2026, 11, 29, 12, 15, 0);
    fixture.detectChanges();

    const headerEl = fixture.nativeElement.querySelector('.report-header');
    expect(headerEl?.querySelector('h1')?.textContent?.trim()).toBe(
      'AAM Facility Stock Position'
    );
    expect(headerEl?.querySelector('p')).toBeNull();
    expect(headerEl?.querySelector('.refresh-bar')).toBeNull();

    const refreshText = fixture.nativeElement
      .querySelector('.refresh-bar span')
      ?.textContent?.replace(/\s+/g, ' ')
      .trim();
    expect(refreshText).toBe('Last Updated: 29-12-2026 12:15 PM');
    expect(
      fixture.nativeElement.querySelector('.refresh-btn')?.textContent?.trim()
    ).toBe('Refresh');
    expect(
      fixture.nativeElement.querySelector('.reset-btn')?.textContent?.trim()
    ).toBe('Reset Filters');

    const exportBtn = fixture.nativeElement.querySelector('.export-btn') as HTMLElement;
    expect(exportBtn?.textContent?.trim()).toBe('Export Excel');
    expect(getComputedStyle(exportBtn).backgroundColor).toBe(
      'rgb(71, 133, 141)'
    );

    const tableColumnCells = Array.from(
      fixture.nativeElement.querySelectorAll(
        'table thead th, table tbody td, table tfoot td.number-column'
      ) as NodeListOf<HTMLElement>
    );
    expect(tableColumnCells.length).toBe(31);
    tableColumnCells.forEach((cell) => {
      expect(getComputedStyle(cell).textAlign).toBe('center');
    });

    const writeSpy = spyOn<any>(component, 'writeExcelFile').and.stub();
    component.exportExcel();
    expect(writeSpy).toHaveBeenCalledTimes(1);
    const [workbook, fileName] = writeSpy.calls.mostRecent().args;
    expect(fileName).toBe('AAM_Facility_Stock_Position.xlsx');
    expect(workbook.SheetNames).toEqual(['Facility Stock']);
    const sheetRows = XLSX.utils.sheet_to_json(
      workbook.Sheets['Facility Stock']
    ) as Record<string, unknown>[];
    expect(sheetRows.length).toBe(3);
    expect(sheetRows[2]['Facility Name']).toBe('TOTAL');
    expect(sheetRows[2]['Current Stock']).toBe(200);
  });
});
