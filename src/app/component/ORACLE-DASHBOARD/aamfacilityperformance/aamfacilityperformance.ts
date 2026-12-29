import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { EMPTY, Observable, Subject, merge, timer } from 'rxjs';
import { catchError, finalize, switchMap, takeUntil } from 'rxjs/operators';
import * as XLSX from 'xlsx';

export interface DistrictPerformance {
  districtid: number;
  districtname: string;
  nooffac: number;
  noofop: number;
  nosindentwh: number;
  nosfacilityreceipt: number;
}

@Component({
  selector: 'app-aamfacilityperformance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aamfacilityperformance.html',
  styleUrl: './aamfacilityperformance.css',
})
export class Aamfacilityperformance implements OnInit, OnDestroy {
    private readonly apiUrl =
    'https://dpdmis.in/AAMAPIMR/api/AAMAdmin/AAMHealthPerformance';

  districtData: DistrictPerformance[] = [];

  totalFacilities = 0;
  totalOpeningStock = 0;
  totalIndentWarehouse = 0;
  totalWarehouseReceipts = 0;

  loading = false;
  errorMessage = '';
  lastUpdated: Date | null = null;

  private destroy$ = new Subject<void>();
  private refresh$ = new Subject<void>();

  constructor(private http: HttpClient) {}

  getHealthPerformance(): Observable<DistrictPerformance[]> {
    return this.http.get<DistrictPerformance[]>(this.apiUrl);
  }

  ngOnInit(): void {
    // Initial load + automatic refresh every 60 seconds
    merge(timer(0, 60000), this.refresh$)
      .pipe(
        switchMap(() => {
          this.loading = true;
          this.errorMessage = '';

          return this.getHealthPerformance().pipe(
            catchError((error) => {
              console.error('API Error:', error);
              this.errorMessage =
                'Unable to load AAM Facility Performance data.';
              return EMPTY;
            }),
            finalize(() => {
              this.loading = false;
            })
          );
        }),
        takeUntil(this.destroy$)
      )
      .subscribe({
        next: (response) => {
          this.districtData = Array.isArray(response) ? response : [];
          this.calculateTotals();
          this.lastUpdated = new Date();
        },
      });
  }

  calculateTotals(): void {
    this.totalFacilities = 0;
    this.totalOpeningStock = 0;
    this.totalIndentWarehouse = 0;
    this.totalWarehouseReceipts = 0;

    this.districtData.forEach((item) => {
      this.totalFacilities += Number(item.nooffac) || 0;
      this.totalOpeningStock += Number(item.noofop) || 0;
      this.totalIndentWarehouse += Number(item.nosindentwh) || 0;
      this.totalWarehouseReceipts += Number(item.nosfacilityreceipt) || 0;
    });
  }

    get tableTotals() {
        return {
            facilities: this.districtData.reduce(
                (sum, row) => sum + (Number(row.nooffac) || 0), 0
            ),

            openingStock: this.districtData.reduce(
                (sum, row) => sum + (Number(row.noofop) || 0), 0
            ),

            indentWarehouse: this.districtData.reduce(
                (sum, row) => sum + (Number(row.nosindentwh) || 0), 0
            ),

            warehouseReceipts: this.districtData.reduce(
                (sum, row) => sum + (Number(row.nosfacilityreceipt) || 0), 0
            )
        };
    }

  refreshData(): void {
    this.refresh$.next();
  }

  buildExportWorkbook(): XLSX.WorkBook {
    const totals = this.tableTotals;
    const rows: (string | number)[][] = [
      [
        'S.No.',
        'District',
        'No. of AAM/SHC Facilities',
        'No. of AAM Opening Stock Entered',
        'No. of AAM Indent to Warehouse',
        'No. of AAM Received from Warehouse',
      ],
      ...this.districtData.map((item, index) => [
        index + 1,
        item.districtname,
        Number(item.nooffac) || 0,
        Number(item.noofop) || 0,
        Number(item.nosindentwh) || 0,
        Number(item.nosfacilityreceipt) || 0,
      ]),
      [
        '',
        'TOTAL',
        totals.facilities,
        totals.openingStock,
        totals.indentWarehouse,
        totals.warehouseReceipts,
      ],
    ];

    const worksheet: XLSX.WorkSheet = XLSX.utils.aoa_to_sheet(rows);
    worksheet['!cols'] = [
      { wch: 8 },
      { wch: 24 },
      { wch: 26 },
      { wch: 32 },
      { wch: 30 },
      { wch: 34 },
    ];

    const workbook: XLSX.WorkBook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'AAM Facility Performance');
    return workbook;
  }

  protected writeExcelFile(workbook: XLSX.WorkBook, fileName: string): void {
    XLSX.writeFile(workbook, fileName);
  }

  exportToExcel(): void {
    if (this.loading || this.districtData.length === 0) {
      return;
    }

    const workbook = this.buildExportWorkbook();
    this.writeExcelFile(workbook, 'AAM_Facility_Performance.xlsx');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
    this.refresh$.complete();
  }
}
