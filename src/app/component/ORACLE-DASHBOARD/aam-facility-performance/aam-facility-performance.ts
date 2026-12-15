import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aam-facility-performance',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aam-facility-performance.html',
  styleUrl: './aam-facility-performance.css',
})
export class AamFacilityPerformance {
  loading = true;

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent) {
    if (event.data === 'OAC_LOADED') {
      this.loading = false;
    }
  }
}
