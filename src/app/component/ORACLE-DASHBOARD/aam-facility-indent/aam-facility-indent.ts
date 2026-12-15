import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-aam-facility-indent',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './aam-facility-indent.html',
  styleUrl: './aam-facility-indent.css',
})
export class AamFacilityIndent {
  loading = true;

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent) {
    if (event.data === 'OAC_LOADED') {
      this.loading = false;
    }
  }
}
