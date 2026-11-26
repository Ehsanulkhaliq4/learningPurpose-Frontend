import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import { profileImageUrl } from '../../../services/image.util';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-view-users',
  templateUrl: './view-users.component.html',
  styleUrl: './view-users.component.css'
})
export class ViewUsersComponent implements OnInit {
  users: any[] = [];
  loading = true;

  constructor(private userService: UserService, private snack: MatSnackBar) {}

  ngOnInit(): void {
    this.userService.getUsers().subscribe({
      next: (data: any) => {
        this.users = data as any[];
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snack.open('Could not load users', 'OK', { duration: 4000 });
      }
    });
  }

  avatar(user: any): string {
    return profileImageUrl(user?.profile);
  }

  initials(user: any): string {
    return `${(user?.firstName || user?.username || 'U').charAt(0)}${(user?.lastName || '').charAt(0)}`.toUpperCase();
  }

  hideBrokenImage(event: Event): void {
    (event.target as HTMLImageElement).style.display = 'none';
  }

  deleteUser(userId: any): void {
    void Swal.fire({
      icon: 'warning',
      title: 'Delete this user?',
      text: 'This action cannot be undone.',
      confirmButtonText: 'Delete',
      confirmButtonColor: '#ef4444',
      showCancelButton: true
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.userService.deleteUser(userId).subscribe({
        next: () => {
          this.users = this.users.filter((user) => user.id !== userId);
          this.snack.open('User deleted', 'OK', { duration: 3000 });
        },
        error: () => this.snack.open('Could not delete this user', 'OK', { duration: 4000 })
      });
    });
  }
}
