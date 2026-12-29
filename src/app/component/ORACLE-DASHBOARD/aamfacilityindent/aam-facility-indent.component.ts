import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import * as XLSX from 'xlsx';
import { ApiService } from '../../../service/api.service';

export interface FacilityIndent {
  districtid: number;
  districtname: string;
  facilityid: number;
  facilityname: string;
  nosdrugsopstock: number;
  nosindent: number;
  nositemsindented: number;
  nosreceipt: number;
  nositemsreceipts: number;
}

@Component({
  selector: 'app-aamfacilityindent',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './aam-facility-indent.component.html',
  styleUrls: ['./aam-facility-indent.component.css'],
})
export class AamFacilityIndentComponent implements OnInit, OnDestroy {
  allData: FacilityIndent[] = [];
  filteredData: FacilityIndent[] = [];

  loading = false;
  errorMessage = '';
  lastUpdated: Date | null = null;

  selectedDistrict = '';
  selectedFacility = '';

  districts: { id: number; name: string }[] = [];
  facilities: { id: number; name: string }[] = [];

  totalFacilities = 0;
  openingStockDrugs = 0;
  totalIndents = 0;
  itemsIndented = 0;
  totalReceipts = 0;
  itemsReceived = 0;

  private destroy$ = new Subject<void>();

  constructor(private api: ApiService) { }

  ngOnInit(): void {
    this.refreshData();
  }

  refreshData(): void {
    this.loading = true;
    this.errorMessage = '';

    this.api
      .KPIFacWiseDrillDown()
      .pipe(takeUntil(this.destroy$))
      .subscribe({
        next: (response) => {
          const rows = Array.isArray(response)
            ? response
            : response?.data ??
            response?.result ??
            response?.Data ??
            response?.Result ??
            [];

          this.allData = rows.map((item: any) => ({
            ...item,
          }));

          this.buildDropdowns();
          this.applyFilters();

          this.lastUpdated = new Date();
          this.loading = false;
        },
        error: (error) => {
          console.error('API Error:', error);
          this.errorMessage = 'Unable to load AAM Facility Indent data.';
          this.loading = false;
        },
      });
  }

  buildDropdowns(): void {
    this.districts = [
      ...new Map(
        this.allData.map((x) => [
          x.districtid,
          {
            id: x.districtid,
            name: x.districtname,
          },
        ])
      ).values(),
    ];

    this.updateFacilities(false);
  }

  updateFacilities(reset = true): void {
    const data = this.allData.filter(
      (x) =>
        !this.selectedDistrict || String(x.districtid) === this.selectedDistrict
    );

    this.facilities = [
      ...new Map(
        data.map((x) => [
          x.facilityid,
          {
            id: x.facilityid,
            name: x.facilityname,
          },
        ])
      ).values(),
    ];

    if (reset) {
      this.selectedFacility = '';
    }

    this.applyFilters();
  }

  applyFilters(): void {
    this.filteredData = this.allData.filter((x) => {
      const districtMatch =
        !this.selectedDistrict ||
        String(x.districtid) === this.selectedDistrict;

      const facilityMatch =
        !this.selectedFacility ||
        String(x.facilityid) === this.selectedFacility;

      return districtMatch && facilityMatch;
    });

    this.calculateKPIs();
  }

  calculateKPIs(): void {
    const sum = (field: keyof FacilityIndent) =>
      this.filteredData.reduce(
        (total, row) => total + (Number(row[field]) || 0),
        0
      );

    this.totalFacilities = new Set(
      this.filteredData.map((x) => x.facilityid)
    ).size;

    this.openingStockDrugs = sum('nosdrugsopstock');
    this.totalIndents = sum('nosindent');
    this.itemsIndented = sum('nositemsindented');
    this.totalReceipts = sum('nosreceipt');
    this.itemsReceived = sum('nositemsreceipts');
  }

  resetFilters(): void {
    this.selectedDistrict = '';
    this.selectedFacility = '';

    this.buildDropdowns();
    this.applyFilters();
  }

  buildExportWorkbook(): XLSX.WorkBook {
    const rows: (string | number)[][] = [
      [
        'S. No.',
        'District',
        'Facility',
        'Opening Stock Drugs',
        'Indents',
        'Items Indented',
        'Receipts',
        'Items Received',
      ],
      ...this.filteredData.map((row, index) => [
        index + 1,
        row.districtname,
        row.facilityname,
        Number(row.nosdrugsopstock) || 0,
        Number(row.nosindent) || 0,
        Number(row.nositemsindented) || 0,
        Number(row.nosreceipt) || 0,
        Number(row.nositemsreceipts) || 0,
      ]),
      [
        '',
        'TOTAL',
        '',
        this.openingStockDrugs,
        this.totalIndents,
        this.itemsIndented,
        this.totalReceipts,
        this.itemsReceived,
      ],
    ];

    const worksheet: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet(rows);
    worksheet['!cols'] = [
      { wch: 8 },
      { wch: 22 },
      { wch: 32 },
      { wch: 20 },
      { wch: 14 },
      { wch: 16 },
      { wch: 14 },
      { wch: 16 },
    ];

    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'AAM Facility Indent');
    return workbook;
  }

  protected writeExcelFile(workbook: XLSX.WorkBook, fileName: string): void {
    XLSX.writeFile(workbook, fileName);
  }

  exportToExcel(): void {
    if (this.loading || this.filteredData.length === 0) {
      return;
    }

    const workbook = this.buildExportWorkbook();
    this.writeExcelFile(workbook, 'AAM_Facility_Indent.xlsx');
  }

  trackByFacility(index: number, item: FacilityIndent): string {
    return `${item.facilityid}_${index}`;
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
