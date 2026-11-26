import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.css'
})
export class LoginComponent {
  loginData = { username: '', password: '' };
  showPassword = false;
  submitting = false;

  constructor(
    private snack: MatSnackBar,
    private login: LoginService,
    private router: Router
  ) {}

  formSubmit(): void {
    if (!this.loginData.username.trim()) {
      this.snack.open('Please enter your username', 'OK', { duration: 3000 });
      return;
    }
    if (!this.loginData.password) {
      this.snack.open('Please enter your password', 'OK', { duration: 3000 });
      return;
    }

    this.submitting = true;
    this.login.generateToken(this.loginData).subscribe({
      next: (data: any) => {
        this.login.loginUser(data.token);
        this.login.getCurrentUser().subscribe({
          next: (user: any) => {
            this.login.setUser(user);
            this.login.loginStatusSubject.next(true);
            this.submitting = false;

            if (this.login.getUserRole() === 'ADMIN') {
              void this.router.navigate(['/admin']);
            } else if (this.login.getUserRole() === 'NORMAL') {
              void this.router.navigate(['/user-dashboard']);
            } else {
              this.login.logout();
              this.snack.open('This account has no valid role', 'OK', { duration: 4000 });
            }
          },
          error: () => {
            this.submitting = false;
            this.login.logout();
            this.snack.open('Could not load your profile. Please try again.', 'OK', { duration: 4000 });
          }
        });
      },
      error: () => {
        this.submitting = false;
        this.snack.open('Invalid username or password', 'TRY AGAIN', { duration: 4000 });
      }
    });
  }
}
