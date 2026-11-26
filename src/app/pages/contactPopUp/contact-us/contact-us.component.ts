import { Component } from '@angular/core';

@Component({
  selector: 'app-contact-us',
  templateUrl: './contact-us.component.html',
  styleUrl: './contact-us.component.css'
})
export class ContactUsComponent {
  onImageError(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }
}
