import { Component, OnDestroy, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { profileImageUrl } from '../../services/image.util';
import { LoginService } from '../../services/login.service';

@Component({
  selector: 'app-navbar',
  templateUrl: './navbar.component.html',
  styleUrl: './navbar.component.css'
})
export class NavbarComponent implements OnInit, OnDestroy {
  isloggedIn = false;
  user: any = null;
  avatarError = false;
  private loginSubscription?: Subscription;

  constructor(public login: LoginService, private router: Router) {}

  ngOnInit(): void {
    this.sync();
    this.loginSubscription = this.login.loginStatusSubject.subscribe(() => this.sync());
  }

  ngOnDestroy(): void {
    this.loginSubscription?.unsubscribe();
  }

  get role(): string {
    return this.user?.authorities?.[0]?.authority ?? '';
  }

  get dashboardUrl(): string {
    return this.role === 'ADMIN' ? '/admin' : '/user-dashboard';
  }

  get avatarUrl(): string {
    return profileImageUrl(this.user?.profile);
  }

  get initials(): string {
    const first = this.user?.firstName ?? this.user?.username ?? '?';
    const last = this.user?.lastName ?? '';
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  }

  logout(): void {
    this.login.logout();
    this.isloggedIn = false;
    this.user = null;
    this.login.loginStatusSubject.next(false);
    void this.router.navigateByUrl('/');
  }

  private sync(): void {
    this.isloggedIn = this.login.isloggedIn();
    this.user = this.isloggedIn ? this.login.getUser() : null;
    this.avatarError = false;
  }
}
