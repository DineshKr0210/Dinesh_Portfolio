import { Component, OnInit } from '@angular/core';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.css']
})
export class ContactComponent implements OnInit {
  formData = {
    name: '',
    email: '',
    message: ''
  };

  constructor() { }

  ngOnInit(): void {
  }

  submitForm(): void {
    if (this.formData.name && this.formData.email && this.formData.message) {
      // In a real application, you would send this data to a backend
      console.log('Form submitted:', this.formData);
      alert(`Thank you ${this.formData.name}! Your message has been sent.`);
      // Reset form
      this.formData = {
        name: '',
        email: '',
        message: ''
      };
    } else {
      alert('Please fill in all fields');
    }
  }

}
