import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.css']
})
export class HomeComponent {
  openProject(): void {
  window.open('https://thecommonseatery.vercel.app/', '_blank');
}
}
