import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';
import baseUrl from './helper';

@Injectable({ providedIn: 'root' })
export class ForgetPasswordService {
  private readonly api = `${baseUrl}/api`;

  constructor(private http: HttpClient) {}

  sendMail(email: string): Observable<any> {
    return this.http.post(`${this.api}/get-otp`, email);
  }

  verifyOtp(email: string, otp: string): Observable<any> {
    return this.http.post(`${this.api}/verify-otp`, { email, otp });
  }

  savePassword(email: string, password: string, resetToken: string): Observable<any> {
    return this.http.post(`${this.api}/change-password`, { email, password, resetToken });
  }
}
