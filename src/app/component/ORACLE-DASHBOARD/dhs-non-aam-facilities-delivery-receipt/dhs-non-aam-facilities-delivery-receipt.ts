import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dhs-non-aam-facilities-delivery-receipt',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dhs-non-aam-facilities-delivery-receipt.html',
  styleUrl: './dhs-non-aam-facilities-delivery-receipt.css',
})
export class DhsNonAamFacilitiesDeliveryReceipt {
  loading = true;

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent) {
    if (event.data === 'OAC_LOADED') {
      this.loading = false;
    }
  }
}
