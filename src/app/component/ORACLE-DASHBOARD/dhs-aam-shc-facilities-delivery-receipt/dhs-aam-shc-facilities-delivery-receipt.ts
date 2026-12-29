import { Component, HostListener } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-dhs-aam-shc-facilities-delivery-receipt',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './dhs-aam-shc-facilities-delivery-receipt.html',
  styleUrl: './dhs-aam-shc-facilities-delivery-receipt.css',
})
export class DhsAamShcFacilitiesDeliveryReceipt {
  loading = true;

  @HostListener('window:message', ['$event'])
  onMessage(event: MessageEvent) {
    if (event.data === 'OAC_LOADED') {
      this.loading = false;
    }
  }
}
