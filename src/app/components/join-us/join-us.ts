import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-join-us',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './join-us.html'
})
export class JoinUsComponent {
  fullName: string = "";
  email: string = "";
  affiliation: string = "";
  isSubmitted: boolean = false; // Added for interaction

  confirmInterest() {
    if (this.fullName && this.email) {
      this.isSubmitted = true;
      // You can also add an alert here to satisfy "Event Binding"
      alert("Registration request sent for " + this.fullName);
    } else {
      alert("Please complete the required fields.");
    }
  }

  resetForm() {
    this.isSubmitted = false;
    this.fullName = "";
    this.email = "";
    this.affiliation = "";
  }
}
