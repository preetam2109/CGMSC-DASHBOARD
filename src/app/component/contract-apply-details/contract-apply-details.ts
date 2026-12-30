import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, ViewChild } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { MatDialogModule } from '@angular/material/dialog';
import { MatIconModule } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { MatMenuModule } from '@angular/material/menu';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatTabsModule } from '@angular/material/tabs';
import { NgbModule } from '@ng-bootstrap/ng-bootstrap';
import { NgSelectModule } from '@ng-select/ng-select';
import { MatTableExporterModule } from 'mat-table-exporter';
import { MatProgressBarModule } from '@angular/material/progress-bar';
import * as XLSX from 'xlsx';
export interface ContractApplyDetail {
  work_id: string;
  divName_En: string;
  district: string;
  blockname: string;
  work: string;
  contractorNAme: string;
  mobNo: string;
  totalAmountOfContract: number;
  totalpaid: number;
  billAMOUNT: number;
  appliedBillNo: number;
  appliedDate: string;
  lProgress: string;
  currentBillProStatus: string;
  subengname: string;
  aeName: string;
}
@Component({
  selector: 'app-contract-apply-details',
   standalone: true,
   imports: [
     CommonModule,
     MatSortModule,
     FormsModule,
     MatPaginatorModule,
     MatTableModule,
     MatTableExporterModule,
     MatInputModule,
     MatDialogModule,
     NgbModule,
     MatMenuModule,
     MatIconModule,
     MatTabsModule,
     NgSelectModule,
     MatProgressBarModule
   ],
  templateUrl: './contract-apply-details.html',
  styleUrl: './contract-apply-details.css',
})
export class ContractApplyDetails {
displayedColumns: string[] = [
    'srNo',
    'work_id',
    'divName_En',
    'district',
    'work',
    'contractorNAme',
    'totalAmountOfContract',
    'totalpaid',
    'billAMOUNT',
    'appliedBillNo',
    'appliedDate',
    'lProgress',
    'currentBillProStatus'
  ];

 dataSource = new MatTableDataSource<ContractApplyDetail>([]);
  isLoading: boolean = false;

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  private apiUrl = 'https://cgmsc.gov.in/HIMIS_APIN/api/ContractorLogin/ContractApplyDetails?divisionid=0&districtid=0&mainschemeid=0&contractorid=0&subengid=0&AEID=0';

  constructor(private http: HttpClient) {}

  ngOnInit(): void {
    this.getContractDetails();
  }

  getContractDetails(): void {
    this.isLoading = true;
    this.http.get<ContractApplyDetail[]>(this.apiUrl).subscribe({
      next: (res) => {
        this.dataSource = new MatTableDataSource(res);
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;
        this.isLoading = false;
      },
      error: (err) => {
        console.error('API Error:', err);
        this.isLoading = false;
      }
    });
  }

  // Table search filter ke liye
  applyFilter(event: Event): void {
    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

    if (this.dataSource.paginator) {
      this.dataSource.paginator.firstPage();
    }
  }
    exportToExcel1(): void {
      // alert('lomesh');
      const worksheet: XLSX.WorkSheet = XLSX.utils.json_to_sheet(
        this.dataSource.data,
      );
  
      const workbook: XLSX.WorkBook = {
        Sheets: { Data: worksheet },
        SheetNames: ['Data'],
      };
  
      XLSX.writeFile(workbook, 'WorkWise_Pending_Bills.xlsx');
  
      const excelBuffer: any = XLSX.write(workbook, {
        bookType: 'xlsx',
        type: 'array',
      });
  
      // this.saveExcelFile1(excelBuffer, 'Data_Table');
    }
}