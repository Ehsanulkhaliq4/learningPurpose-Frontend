import { Component, OnInit } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, ValidationErrors, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import Swal from 'sweetalert2';
import { ForgetPasswordService } from '../../../services/forget-password.service';

@Component({
  selector: 'app-change-password-page',
  templateUrl: './change-password-page.component.html',
  styleUrl: './change-password-page.component.css'
})
export class ChangePasswordPageComponent implements OnInit {
  changePasswordForm!: FormGroup;
  showPassword = false;
  submitting = false;

  constructor(
    private snack: MatSnackBar,
    private router: Router,
    private service: ForgetPasswordService,
    private fb: FormBuilder
  ) {}

  ngOnInit(): void {
    this.changePasswordForm = this.fb.group({
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmPassword: ['', Validators.required]
    }, { validators: this.passwordsMatch });

    const email = sessionStorage.getItem('lp.resetEmail');
    const token = sessionStorage.getItem('lp.resetToken');
    if (!email || !token) {
      void this.router.navigateByUrl('/forgot-password');
    }
  }

  changePassword(): void {
    if (this.changePasswordForm.invalid) {
      this.snack.open('Check your passwords and try again', 'OK', { duration: 3000 });
      return;
    }

    const email = sessionStorage.getItem('lp.resetEmail') ?? '';
    const resetToken = sessionStorage.getItem('lp.resetToken') ?? '';
    const password = this.changePasswordForm.value.password;

    this.submitting = true;
    this.service.savePassword(email, password, resetToken).subscribe({
      next: async () => {
        sessionStorage.removeItem('lp.resetEmail');
        sessionStorage.removeItem('lp.resetToken');
        sessionStorage.removeItem('lp.resetDevCode');
        this.submitting = false;
        await Swal.fire({
          title: 'Password updated',
          text: 'You can now log in with your new password.',
          icon: 'success',
          confirmButtonColor: '#6366f1'
        });
        void this.router.navigateByUrl('/login');
      },
      error: (error) => {
        this.submitting = false;
        this.snack.open(error?.error?.message ?? 'Could not update your password. Try again.', 'OK', { duration: 5000 });
      }
    });
  }

  private passwordsMatch(control: AbstractControl): ValidationErrors | null {
    const password = control.get('password')?.value;
    const confirmation = control.get('confirmPassword')?.value;
    return password === confirmation ? null : { passwordsMismatch: true };
  }
}
