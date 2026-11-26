import { HttpClient } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import baseUrl from '../../../services/helper';

@Component({
  selector: 'app-addbook',
  templateUrl: './addbook.component.html',
  styleUrl: './addbook.component.css'
})
export class AddbookComponent {
  bookForm: FormGroup;
  pictureFile: File | null = null;
  pdfFile: File | null = null;
  pictureFileError = false;
  pdfFileError = false;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private http: HttpClient,
    private snack: MatSnackBar
  ) {
    this.bookForm = this.fb.group({
      description: ['', Validators.required],
      title: ['', Validators.required],
      author: ['', Validators.required]
    });
  }

  onFileChange(event: any, fileType: string): void {
    const file = event.target.files?.[0];
    if (fileType === 'picture') {
      this.pictureFile = file?.type.startsWith('image/') ? file : null;
      this.pictureFileError = !this.pictureFile;
    } else if (fileType === 'pdf') {
      this.pdfFile = file?.type === 'application/pdf' ? file : null;
      this.pdfFileError = !this.pdfFile;
    }
  }

  onSubmit(): void {
    if (this.bookForm.invalid || !this.pictureFile || !this.pdfFile) {
      this.snack.open('Fill in all fields and attach a cover image plus PDF', 'OK', { duration: 4000 });
      return;
    }

    const formData = new FormData();
    formData.append('title', this.bookForm.value.title);
    formData.append('author', this.bookForm.value.author);
    formData.append('description', this.bookForm.value.description);
    formData.append('bookPicture', this.pictureFile);
    formData.append('pdfBook', this.pdfFile);

    this.submitting = true;
    this.http.post(`${baseUrl}/api/create`, formData).subscribe({
      next: () => {
        this.submitting = false;
        this.bookForm.reset();
        this.pictureFile = null;
        this.pdfFile = null;
        this.snack.open('Book added to the store', 'OK', { duration: 4000 });
      },
      error: () => {
        this.submitting = false;
        this.snack.open('Could not upload the book. Try again.', 'OK', { duration: 5000 });
      }
    });
  }
}
