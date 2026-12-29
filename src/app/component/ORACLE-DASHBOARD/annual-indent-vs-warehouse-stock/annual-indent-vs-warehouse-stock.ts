import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-annual-indent-vs-warehouse-stock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './annual-indent-vs-warehouse-stock.html',
  styleUrl: './annual-indent-vs-warehouse-stock.css',
})
export class AnnualIndentVsWarehouseStock {
  loading = true;

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent) {
    if (event.data === 'OAC_LOADED') {
      this.loading = false;
    }
  }
}
