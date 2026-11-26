import { Component, OnInit } from '@angular/core';
import { LoginService } from '../../../services/login.service';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrl: './dashboard.component.css'
})
export class DashboardComponent implements OnInit {
  userName = '';

  constructor(private login: LoginService) {}

  ngOnInit(): void {
    this.userName = this.login.getUser()?.firstName ?? this.login.getUser()?.username ?? 'Admin';
  }
}
