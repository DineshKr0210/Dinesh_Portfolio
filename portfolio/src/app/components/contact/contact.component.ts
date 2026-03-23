import { Component, OnInit } from '@angular/core';
import emailjs from '@emailjs/browser';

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

  isLoading = false;
  successMessage = '';
  errorMessage = '';

  constructor() { }

  ngOnInit(): void {
    // Initialize EmailJS with your Public Key
    // Get your Public Key from https://dashboard.emailjs.com
    emailjs.init('kaN-vqM_MBtRlMRI-'); // Replace with your EmailJS public key
  }

  submitForm(): void {
    if (!this.formData.name || !this.formData.email || !this.formData.message) {
      this.errorMessage = 'Please fill in all fields';
      setTimeout(() => this.errorMessage = '', 3000);
      return;
    }

    this.isLoading = true;
    this.successMessage = '';
    this.errorMessage = '';

    // Prepare email parameters
    const templateParams = {
      name: this.formData.name,
      email: this.formData.email,
      message: this.formData.message,
      to_email: 'dineshkumar981215@gmail.com' // Your email
    };

    // Send email through EmailJS
    emailjs.send('service_hid4tul', 'template_asr9t3f', templateParams)
      .then((response) => {
        console.log('Email sent successfully!', response);
        this.isLoading = false;
        this.successMessage = `Thank you ${this.formData.name}! Your message has been sent successfully. I'll get back to you soon!`;
        
        // Reset form
        this.formData = {
          name: '',
          email: '',
          message: ''
        };

        // Clear success message after 5 seconds
        setTimeout(() => this.successMessage = '', 5000);
      })
      .catch((error) => {
        console.error('Error sending email:', error);
        this.isLoading = false;
        this.errorMessage = 'Failed to send message. Please try again or contact me directly at dineshkumar981215@gmail.com';
        setTimeout(() => this.errorMessage = '', 5000);
      });
  }

}
