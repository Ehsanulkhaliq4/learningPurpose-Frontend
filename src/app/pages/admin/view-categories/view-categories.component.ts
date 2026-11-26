import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import { CategoryService } from '../../../services/category.service';

@Component({
  selector: 'app-view-categories',
  templateUrl: './view-categories.component.html',
  styleUrl: './view-categories.component.css'
})
export class ViewCategoriesComponent implements OnInit {
  categories: any[] = [];
  deletingId: any = null;

  constructor(
    private categoryService: CategoryService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.loadCategories();
  }

  private loadCategories(): void {
    this.categoryService.categories().subscribe({
      next: (data: any) => this.categories = data as any[],
      error: () => this.snack.open('Could not load categories', 'OK', { duration: 4000 })
    });
  }

  deleteCategory(category: any): void {
    void Swal.fire({
      icon: 'warning',
      title: `Delete "${category.title}"?`,
      text: 'Its quizzes and questions will also be removed. This cannot be undone.',
      confirmButtonText: 'Delete',
      confirmButtonColor: '#ef4444',
      showCancelButton: true
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }

      this.deletingId = category.cid;
      this.categoryService.deleteCategory(category.cid).subscribe({
        next: () => {
          this.categories = this.categories.filter((item) => item.cid !== category.cid);
          this.deletingId = null;
          this.snack.open('Category deleted', 'OK', { duration: 3000 });
        },
        error: () => {
          this.deletingId = null;
          this.snack.open('Could not delete this category', 'OK', { duration: 4000 });
        }
      });
    });
  }
}
