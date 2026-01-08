import { Component } from '@angular/core';

@Component({ selector: 'app-about', templateUrl: './about.html' })
export class AboutComponent {
  onGiftClick() {
    alert("FREE GIFT: Use code PRELIM2026 for a 50% discount on your next registration!");
  }
}
