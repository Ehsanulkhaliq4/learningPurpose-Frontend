import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { ForgetPasswordService } from '../../services/forget-password.service';

@Component({
  selector: 'app-forgotpassword',
  templateUrl: './forgotpassword.component.html',
  styleUrl: './forgotpassword.component.css'
})
export class ForgotpasswordComponent implements OnInit {
  sendOtpForm!: FormGroup;
  submitting = false;

  constructor(
    private snack: MatSnackBar,
    private router: Router,
    private service: ForgetPasswordService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.sendOtpForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]]
    });
  }

  formSubmit(): void {
    if (this.sendOtpForm.invalid) {
      this.snack.open('Enter a valid email address', 'OK', { duration: 3000 });
      return;
    }

    const email: string = this.sendOtpForm.value.email.trim();
    this.submitting = true;
    sessionStorage.removeItem('lp.resetDevCode');

    this.service.sendMail(email).subscribe({
      next: (response: any) => {
        // Session-scoped: never overwrite the logged-in user in localStorage.
        sessionStorage.setItem('lp.resetEmail', email);
        if (response?.emailSent === false && response?.devCode) {
          sessionStorage.setItem('lp.resetDevCode', String(response.devCode));
        }
        this.submitting = false;
        void this.router.navigateByUrl('/verify-otp-page');
        this.snack.open(response?.message ?? 'We sent a verification code to your email', 'OK', { duration: 5000 });
      },
      error: (error) => {
        this.submitting = false;
        this.snack.open(error?.error?.message ?? 'Could not send the code. Try again.', 'OK', { duration: 5000 });
      }
    });
  }
}
