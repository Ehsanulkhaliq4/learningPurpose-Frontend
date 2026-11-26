import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import baseUrl from './helper';

@Injectable({
  providedIn: 'root'
})
export class LoginService {

  public loginStatusSubject = new Subject<boolean>();

  constructor(private http: HttpClient) {}

  public getCurrentUser() {
    return this.http.get(`${baseUrl}/current-user`);
  }

  public generateToken(loginData: any) {
    return this.http.post(`${baseUrl}/generate-token`, loginData);
  }

  public loginUser(token: string): boolean {
    localStorage.setItem('token', token);
    return true;
  }

  public isloggedIn(): boolean {
    const token = localStorage.getItem('token');
    return token !== null && token !== '' && token !== 'undefined';
  }

  public logout(): boolean {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    sessionStorage.removeItem('lp.resetEmail');
    sessionStorage.removeItem('lp.resetToken');
    return true;
  }

  public getToken(): string | null {
    return localStorage.getItem('token');
  }

  public setUser(user: any): void {
    localStorage.setItem('user', JSON.stringify(user));
  }

  public getUser(): any | null {
    const userStr = localStorage.getItem('user');
    if (userStr) {
      try {
        return JSON.parse(userStr);
      } catch {
        this.logout();
      }
    }
    return null;
  }

  public getUserRole(): string | null {
    return this.getUser()?.authorities?.[0]?.authority ?? null;
  }
}
