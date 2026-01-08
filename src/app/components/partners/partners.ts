import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './partners.html'
})
export class PartnersComponent {
  partners = [
    { name: 'Microsoft', sponsor: 'Platinum', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg', url: 'https://www.microsoft.com' },
    { name: 'Apple, Inc.', sponsor: 'Gold', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg', url: 'https://www.apple.com' },
    { name: 'Amazon', sponsor: 'Silver', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', url: 'https://www.amazon.com' },
    { name: 'Google, Inc.', sponsor: 'Bronze', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg', url: 'https://www.google.com' }
  ];
}
