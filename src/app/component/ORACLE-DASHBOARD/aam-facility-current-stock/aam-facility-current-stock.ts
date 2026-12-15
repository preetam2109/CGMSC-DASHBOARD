import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aam-facility-current-stock',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aam-facility-current-stock.html',
  styleUrl: './aam-facility-current-stock.css',
})
export class AamFacilityCurrentStock {
  loading = true;

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent) {
    if (event.data === 'OAC_LOADED') {
      this.loading = false;
    }
  }
}
