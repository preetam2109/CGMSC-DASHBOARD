import { Component, OnDestroy, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Subject, takeUntil, finalize } from 'rxjs';
import * as XLSX from 'xlsx';

export interface StockItem {
  districtId: number;
  districtName: string;
  blockId: number;
  blockName: string;
  facilityId: number;
  facilityName: string;
  code: string;
  categoryName: string;
  itemType: string;
  itemName: string;
  strength: string;
  edlType: string;
  currentStock: number;
  itemId: number;
}

@Component({
  selector: 'app-aam-facility-stock-position',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './aam-facility-stock-position.component.html',
  styleUrls: ['./aam-facility-stock-position.component.css'],
})
export class AamFacilityStockPositionComponent implements OnInit, OnDestroy {
  private destroy$ = new Subject<void>();

  private apiUrl =
    'https://dpdmis.in/AAMAPIMR/api/AAMAdmin/getFacilityItemWiseStock';

  allData: StockItem[] = [];
  filteredData: StockItem[] = [];

  loading = false;
  errorMessage = '';
  lastUpdated: Date | null = null;

  // Filters
  selectedDistrict = '';
  selectedBlock = '';
  selectedFacility = '';
  selectedCategory = '';
  selectedItemType = '';
  selectedEdlType = '';
  searchItem = '';

  // Dropdown options
  districts: { id: string; name: string }[] = [];
  blocks: string[] = [];
  facilities: { id: string; name: string }[] = [];
  categories: string[] = [];
  itemTypes: string[] = [];
  edlTypes: string[] = [];
  itemOptions: string[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.refreshData();
  }

  private getValue(obj: any, keys: string[], fallback: any = ''): any {
    for (const key of keys) {
      const found = Object.keys(obj || {}).find(
        (k) => k.toLowerCase() === key.toLowerCase()
      );

      if (found !== undefined && obj[found] !== null) {
        return obj[found];
      }
    }

    return fallback;
  }

  private normalizeData(response: any): StockItem[] {
    let records: any[] = [];

    if (Array.isArray(response)) {
      records = response;
    } else if (Array.isArray(response?.data)) {
      records = response.data;
    } else if (Array.isArray(response?.result)) {
      records = response.result;
    } else if (Array.isArray(response?.Data)) {
      records = response.Data;
    }

    return records.map((x: any) => ({
      districtId: Number(
        this.getValue(x, ['districtid', 'distId', 'district_id'], 0)
      ),
      districtName: String(
        this.getValue(x, ['districtname', 'districtName'], '')
      ).trim(),
      blockId: Number(
        this.getValue(
          x,
          ['locationid', 'location_id', 'blockid', 'blockId', 'block_id'],
          0
        )
      ),
      blockName: String(
        this.getValue(
          x,
          ['locationname', 'locationName', 'blockname', 'blockName'],
          ''
        )
      ).trim(),
      facilityId: Number(
        this.getValue(x, ['facilityid', 'facId', 'facility_id'], 0)
      ),
      facilityName: String(
        this.getValue(x, ['facilityname', 'facilityName'], '')
      ).trim(),
      code: String(this.getValue(x, ['itemcode', 'code', 'itemCode'], '')).trim(),
      categoryName: String(
        this.getValue(x, ['categoryname', 'categoryName', 'category'], '')
      ).trim(),
      itemType: String(
        this.getValue(x, ['itemtypename', 'itemtype', 'itemType'], '')
      ).trim(),
      itemName: String(this.getValue(x, ['itemname', 'itemName'], '')).trim(),
      strength: String(this.getValue(x, ['strength', 'strength1'], '')).trim(),
      edlType: String(
        this.getValue(x, ['edltype', 'edlType', 'edltypename'], '')
      ).trim(),
      currentStock:
        Number(
          this.getValue(x, ['currentstock', 'currentStock', 'readyforissue'], 0)
        ) || 0,
      itemId: Number(this.getValue(x, ['itemid', 'itemId'], 0)),
    }));
  }

  refreshData(): void {
    this.loading = true;
    this.errorMessage = '';

    const params = new HttpParams()
      .set('distId', '0')
      .set('facId', '0')
      .set('itemId', '0');

    this.http
      .get<any>(this.apiUrl, { params })
      .pipe(
        takeUntil(this.destroy$),
        finalize(() => (this.loading = false))
      )
      .subscribe({
        next: (response) => {
          this.allData = this.normalizeData(response);
          this.lastUpdated = new Date();
          this.buildDropdowns();
          this.applyFilters();
        },
        error: (error) => {
          console.error('Stock API Error:', error);
          this.errorMessage = 'Unable to load stock data. Please try again.';
          this.allData = [];
          this.filteredData = [];
          this.itemOptions = [];
          this.buildDropdowns();
        },
      });
  }

  private unique<T>(values: T[]): T[] {
    return [
      ...new Set(
        values.filter((v) => v !== null && v !== undefined && (v as any) !== '')
      ),
    ];
  }

  buildDropdowns(): void {
    this.districts = Array.from(
      new Map(
        this.allData
          .filter((x) => x.districtId && x.districtName)
          .map((x) => [
            String(x.districtId),
            { id: String(x.districtId), name: x.districtName },
          ])
      ).values()
    ).sort((a, b) => a.name.localeCompare(b.name));

    this.categories = this.unique(this.allData.map((x) => x.categoryName)).sort(
      (a, b) => a.localeCompare(b)
    );
    this.itemTypes = this.unique(this.allData.map((x) => x.itemType)).sort(
      (a, b) => a.localeCompare(b)
    );
    this.edlTypes = this.unique(this.allData.map((x) => x.edlType)).sort(
      (a, b) => a.localeCompare(b)
    );

    this.updateBlocks();
    this.updateFacilities();
  }

  private updateBlocks(): void {
    this.blocks = this.unique(
      this.allData
        .filter(
          (x) =>
            !this.selectedDistrict ||
            String(x.districtId) === String(this.selectedDistrict)
        )
        .map((x) => x.blockName)
    ).sort((a, b) => a.localeCompare(b));
  }

  private updateFacilities(): void {
    this.facilities = Array.from(
      new Map(
        this.allData
          .filter(
            (x) =>
              x.facilityId &&
              x.facilityName &&
              (!this.selectedDistrict ||
                String(x.districtId) === String(this.selectedDistrict)) &&
              (!this.selectedBlock || x.blockName === this.selectedBlock)
          )
          .map((x) => [
            String(x.facilityId),
            { id: String(x.facilityId), name: x.facilityName },
          ])
      ).values()
    ).sort((a, b) => a.name.localeCompare(b.name));
  }

  onDistrictChange(): void {
    this.selectedBlock = '';
    this.selectedFacility = '';
    this.updateBlocks();
    this.updateFacilities();
    this.applyFilters();
  }

  onBlockChange(): void {
    this.selectedFacility = '';
    this.updateFacilities();
    this.applyFilters();
  }

  onFacilityChange(): void {
    this.applyFilters();
  }

  trackByOption(
    index: number,
    item: { id: string; name: string }
  ): string {
    return item.id;
  }

  trackByText(index: number, item: string): string {
    return item;
  }

  private formatSearchItemLabel(item: StockItem): string {
    const code = item.code.trim();
    const name = item.itemName.trim();
    if (code && name) {
      return `${code} - ${name}`;
    }
    return code || name;
  }

  applyFilters(): void {
    const search = this.searchItem.trim().toLowerCase();

    const dropdownFiltered = this.allData.filter((x) => {
      const districtMatch =
        !this.selectedDistrict ||
        String(x.districtId) === this.selectedDistrict;

      const blockMatch =
        !this.selectedBlock || x.blockName === this.selectedBlock;

      const facilityMatch =
        !this.selectedFacility ||
        String(x.facilityId) === this.selectedFacility;

      const categoryMatch =
        !this.selectedCategory || x.categoryName === this.selectedCategory;

      const itemTypeMatch =
        !this.selectedItemType || x.itemType === this.selectedItemType;

      const edlMatch =
        !this.selectedEdlType || x.edlType === this.selectedEdlType;

      return (
        districtMatch &&
        blockMatch &&
        facilityMatch &&
        categoryMatch &&
        itemTypeMatch &&
        edlMatch
      );
    });

    this.itemOptions = this.unique(
      dropdownFiltered.map((x) => this.formatSearchItemLabel(x))
    );

    this.filteredData = dropdownFiltered.filter((x) => {
      if (!search) {
        return true;
      }

      const codeLower = x.code.trim().toLowerCase();
      const nameLower = x.itemName.trim().toLowerCase();
      const combinedSpace = `${codeLower} ${nameLower}`.trim();
      const combinedDash =
        codeLower && nameLower ? `${codeLower} - ${nameLower}` : combinedSpace;
      const combinedCompact = `${codeLower}${nameLower}`;

      return (
        codeLower.includes(search) ||
        nameLower.includes(search) ||
        combinedSpace.includes(search) ||
        combinedDash.includes(search) ||
        combinedCompact.includes(search)
      );
    });
  }

  resetFilters(): void {
    this.selectedDistrict = '';
    this.selectedBlock = '';
    this.selectedFacility = '';
    this.selectedCategory = '';
    this.selectedItemType = '';
    this.selectedEdlType = '';
    this.searchItem = '';

    this.updateBlocks();
    this.updateFacilities();
    this.applyFilters();
  }

  get totalFacilities(): number {
    return new Set(
      this.filteredData.map((x) => x.facilityId).filter((x) => x !== 0)
    ).size;
  }

  get totalItems(): number {
    return new Set(
      this.filteredData.map((x) => x.itemId || x.code || x.itemName)
    ).size;
  }

  get totalCurrentStock(): number {
    return this.filteredData.reduce((total, x) => total + x.currentStock, 0);
  }

  buildExportWorkbook(): XLSX.WorkBook {
    const exportData = this.filteredData.map((x, index) => ({
      'S.No.': index + 1,
      'District Name': x.districtName,
      'Block Name': x.blockName,
      'Facility Name': x.facilityName,
      Code: x.code,
      'Item Type': x.itemType,
      Items: x.itemName,
      Strength: x.strength,
      'EDL Type': x.edlType,
      'Current Stock': x.currentStock,
    }));

    exportData.push({
      'S.No.': '' as any,
      'District Name': '' as any,
      'Block Name': '' as any,
      'Facility Name': 'TOTAL' as any,
      Code: '' as any,
      'Item Type': '' as any,
      Items: '' as any,
      Strength: '' as any,
      'EDL Type': '' as any,
      'Current Stock': this.totalCurrentStock,
    });

    const worksheet = XLSX.utils.json_to_sheet(exportData);
    worksheet['!cols'] = [
      { wch: 8 },
      { wch: 20 },
      { wch: 20 },
      { wch: 28 },
      { wch: 16 },
      { wch: 18 },
      { wch: 32 },
      { wch: 18 },
      { wch: 15 },
      { wch: 16 },
    ];

    const workbook = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(workbook, worksheet, 'Facility Stock');
    return workbook;
  }

  protected writeExcelFile(workbook: XLSX.WorkBook, fileName: string): void {
    XLSX.writeFile(workbook, fileName);
  }

  exportExcel(): void {
    if (this.loading || this.filteredData.length === 0) {
      return;
    }

    const workbook = this.buildExportWorkbook();
    this.writeExcelFile(workbook, 'AAM_Facility_Stock_Position.xlsx');
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}
