import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { UserService } from '../../services/user.service';

@Component({
  selector: 'app-signup',
  templateUrl: './signup.component.html',
  styleUrl: './signup.component.css'
})
export class SignupComponent {
  user = {
    username: '',
    password: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    profile: ''
  };

  showPassword = false;
  submitting = false;
  uploadingPhoto = false;
  photoPreview = '';
  private photoFile: File | null = null;

  constructor(
    private userService: UserService,
    private snack: MatSnackBar,
    private router: Router
  ) {}

  get initials(): string {
    const first = this.user.firstName.trim() || this.user.username.trim() || '?';
    const last = this.user.lastName.trim();
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  }

  onProfileSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }

    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.type)) {
      this.snack.open('Choose a PNG, JPG, WEBP or GIF image', 'OK', { duration: 4000 });
      input.value = '';
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      this.snack.open('Profile picture must be 5 MB or smaller', 'OK', { duration: 4000 });
      input.value = '';
      return;
    }

    this.photoFile = file;
    const reader = new FileReader();
    reader.onload = () => {
      this.photoPreview = typeof reader.result === 'string' ? reader.result : '';
    };
    reader.readAsDataURL(file);
  }

  removePhoto(input?: HTMLInputElement): void {
    this.photoFile = null;
    this.photoPreview = '';
    this.user.profile = '';
    if (input) {
      input.value = '';
    }
  }

  formSubmit(): void {
    if (!this.user.username.trim() || !this.user.email.trim()) {
      this.snack.open('Username and email are required', 'OK', { duration: 3000 });
      return;
    }
    if (this.user.password.length < 6) {
      this.snack.open('Password must be at least 6 characters', 'OK', { duration: 3000 });
      return;
    }

    if (this.photoFile) {
      this.uploadingPhoto = true;
      this.userService.uploadProfileImage(this.photoFile).subscribe({
        next: (response) => {
          this.uploadingPhoto = false;
          this.user.profile = response.url;
          this.submitAccount();
        },
        error: (error) => {
          this.uploadingPhoto = false;
          this.snack.open(this.readError(error, 'Could not upload your photo'), '', { duration: 5000 });
        }
      });
      return;
    }

    this.submitAccount();
  }

  private submitAccount(): void {
    this.submitting = true;
    this.userService.addUser(this.user).subscribe({
      next: (data: any) => {
        this.submitting = false;
        void Swal.fire({
          title: 'You’re all set!',
          text: `Welcome, ${data.username}. Log in to start learning.`,
          icon: 'success',
          confirmButtonColor: '#6366f1'
        }).then(() => void this.router.navigate(['/login']));
      },
      error: (error: any) => {
        this.submitting = false;
        // Surface the real server message instead of hiding it behind a generic error.
        this.snack.open(this.readError(error, 'Something went wrong. Please try again.'), '', { duration: 5000 });
      }
    });
  }

  private readError(error: any, fallback: string): string {
    if (typeof error?.error === 'string' && error.error.trim()) {
      return error.error;
    }
    if (error?.error?.message) {
      return error.error.message;
    }
    return error?.message || fallback;
  }
}
