import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-contact',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './contact.component.html'
})
export class ContactComponent {
  username = '';
  email = '';
  message = '';
  submitted = false;

  submitForm() {
    if (!this.username || !this.email) {
      alert('Please fill required fields: Name and Email.');
      return;
    }
    // simulate submit
    this.submitted = true;
    setTimeout(() => {
      alert(`Thank you, ${this.username}! Your message has been sent.`);
      this.username = '';
      this.email = '';
      this.message = '';
      this.submitted = false;
    }, 600);
  }
}
