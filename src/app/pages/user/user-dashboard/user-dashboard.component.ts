import { Component, OnInit } from '@angular/core';
import { profileImageUrl } from '../../../services/image.util';
import { LoginService } from '../../../services/login.service';

@Component({
  selector: 'app-user-dashboard',
  templateUrl: './user-dashboard.component.html',
  styleUrl: './user-dashboard.component.css'
})
export class UserDashboardComponent implements OnInit {
  userName = '';
  avatarError = false;

  constructor(private login: LoginService) {}

  ngOnInit(): void {
    const user = this.login.getUser();
    this.userName = user?.firstName || user?.username || 'Learner';
  }

  get avatarUrl(): string {
    return profileImageUrl(this.login.getUser()?.profile);
  }
}
