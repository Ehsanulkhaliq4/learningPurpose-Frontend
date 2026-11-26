import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ForgetPasswordService } from '../../../services/forget-password.service';

@Component({
  selector: 'app-verify-otp',
  templateUrl: './verify-otp.component.html',
  styleUrl: './verify-otp.component.css'
})
export class VerifyOtpComponent implements OnInit {
  verifyOtpForm!: FormGroup;
  email = '';
  devCode = '';
  submitting = false;

  constructor(
    private snack: MatSnackBar,
    private router: Router,
    private service: ForgetPasswordService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.verifyOtpForm = this.fb.group({
      otp: ['', [Validators.required, Validators.pattern(/^\d{6}$/)]]
    });

    this.email = sessionStorage.getItem('lp.resetEmail') ?? '';
    if (!this.email) {
      void this.router.navigateByUrl('/forgot-password');
      return;
    }

    // Only present when SMTP failed and the backend fallback is enabled.
    this.devCode = sessionStorage.getItem('lp.resetDevCode') ?? '';
    if (this.devCode) {
      this.verifyOtpForm.get('otp')?.setValue(this.devCode);
    }
  }

  formSubmit(): void {
    if (this.verifyOtpForm.invalid) {
      this.snack.open('Enter the 6-digit code from your email', 'OK', { duration: 3000 });
      return;
    }

    this.submitting = true;
    this.service.verifyOtp(this.email, this.verifyOtpForm.value.otp.trim()).subscribe({
      next: (response) => {
        sessionStorage.setItem('lp.resetToken', response.resetToken);
        sessionStorage.removeItem('lp.resetDevCode');
        this.submitting = false;
        void this.router.navigateByUrl('/change-password');
      },
      error: (error) => {
        this.submitting = false;
        this.snack.open(error?.error?.message ?? 'That code is not valid. Try again.', 'OK', { duration: 5000 });
      }
    });
  }
}
