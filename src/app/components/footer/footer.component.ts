import { Component } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ContactUsComponent } from '../../pages/contactPopUp/contact-us/contact-us.component';

@Component({
  selector: 'app-footer',
  templateUrl: './footer.component.html',
  styleUrl: './footer.component.css'
})
export class FooterComponent {
  readonly year = new Date().getFullYear();

  constructor(private dialog: MatDialog) {}

  openContact(): void {
    this.dialog.open(ContactUsComponent, { width: '560px', maxWidth: '92vw' });
  }
}
