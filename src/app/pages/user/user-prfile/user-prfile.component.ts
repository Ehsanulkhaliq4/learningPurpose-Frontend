import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { DEFAULT_AVATAR, profileImageUrl } from '../../../services/image.util';
import { LoginService } from '../../../services/login.service';
import { UserService } from '../../../services/user.service';

@Component({
  selector: 'app-user-prfile',
  templateUrl: './user-prfile.component.html',
  styleUrl: './user-prfile.component.css'
})
export class UserPrfileComponent implements OnInit {
  user: any = null;
  loading = true;
  uploadingPhoto = false;
  photoError = false;
  photoUrl = DEFAULT_AVATAR;

  constructor(
    private login: LoginService,
    private userService: UserService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.login.getCurrentUser().subscribe({
      next: (user) => {
        this.user = user;
        this.photoUrl = profileImageUrl((user as any)?.profile);
        this.photoError = false;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snack.open('Could not load your profile', 'OK', { duration: 4000 });
      }
    });
  }

  get initials(): string {
    return `${(this.user?.firstName ?? '?').charAt(0)}${(this.user?.lastName ?? '').charAt(0)}`.toUpperCase();
  }

  onPhotoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    if (!file) {
      return;
    }
    const allowed = ['image/png', 'image/jpeg', 'image/webp', 'image/gif'];
    if (!allowed.includes(file.type) || file.size > 5 * 1024 * 1024) {
      this.snack.open('Choose a PNG, JPG, WEBP or GIF under 5 MB', 'OK', { duration: 4000 });
      input.value = '';
      return;
    }

    this.uploadingPhoto = true;
    this.userService.changeProfileImage(file).subscribe({
      next: (response) => {
        this.user = { ...this.user, profile: response.profile };
        this.photoUrl = profileImageUrl(response.profile);
        this.photoError = false;
        this.login.setUser(this.user);
        this.login.loginStatusSubject.next(true);
        this.uploadingPhoto = false;
        this.snack.open('Profile photo updated', 'OK', { duration: 3000 });
      },
      error: () => {
        this.uploadingPhoto = false;
        this.snack.open('Could not update your photo', 'OK', { duration: 4000 });
      }
    });
  }
}
