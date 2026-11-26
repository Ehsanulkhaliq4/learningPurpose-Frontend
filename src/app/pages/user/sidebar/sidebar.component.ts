import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { profileImageUrl } from '../../../services/image.util';
import { CategoryService } from '../../../services/category.service';
import { LoginService } from '../../../services/login.service';

@Component({
  selector: 'app-sidebar-user',
  templateUrl: './sidebar.component.html',
  styleUrl: './sidebar.component.css'
})
export class SidebarComponent implements OnInit {
  categories: any[] = [];
  user: any = null;
  avatarError = false;

  constructor(
    private categoryService: CategoryService,
    private snack: MatSnackBar,
    private login: LoginService
  ) {}

  ngOnInit(): void {
    this.user = this.login.getUser();
    this.categoryService.categories().subscribe({
      next: (data) => this.categories = data as any[],
      error: () => this.snack.open('Could not load quiz categories', 'OK', { duration: 3000 })
    });
  }

  get avatarUrl(): string {
    return profileImageUrl(this.user?.profile);
  }

  get initials(): string {
    const first = this.user?.firstName || this.user?.username || '?';
    const last = this.user?.lastName || '';
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  }
}
