import { Component } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { PostService } from '../../../services/post.service';

@Component({
  selector: 'app-serch-blog',
  templateUrl: './serch-blog.component.html',
  styleUrl: './serch-blog.component.css'
})
export class SerchBlogComponent {
  results: any[] = [];
  name = '';
  searched = false;
  loading = false;

  constructor(private postService: PostService, private snack: MatSnackBar) {}

  searchByName(): void {
    if (!this.name.trim()) {
      this.snack.open('Enter a keyword to search', 'OK', { duration: 3000 });
      return;
    }

    this.loading = true;
    this.postService.searchByName(this.name.trim()).subscribe({
      next: (response: any) => {
        this.results = (response as any[]).map(post => ({
          ...post,
          processedImg: 'data:image/jpeg;base64,' + post.dto?.byteImg
        }));
        this.searched = true;
        this.loading = false;
      },
      error: () => {
        this.results = [];
        this.searched = true;
        this.loading = false;
        this.snack.open('Could not search right now', 'OK', { duration: 4000 });
      }
    });
  }
}
