import { Component, OnInit } from '@angular/core';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CategoryService } from '../../../services/category.service';
import { DashboardService, DashboardStats } from '../../../services/dashboard.service';
import { profileImageUrl } from '../../../services/image.util';
import { LoginService } from '../../../services/login.service';
import { QuizService } from '../../../services/quiz.service';

@Component({
  selector: 'app-learner-home',
  templateUrl: './learner-home.component.html',
  styleUrl: './learner-home.component.css'
})
export class LearnerHomeComponent implements OnInit {
  user: any = null;
  stats: DashboardStats | null = null;
  categories: any[] = [];
  quizzes: any[] = [];
  loading = true;
  avatarError = false;

  readonly quickActions = [
    { icon: 'quiz', label: 'All quizzes', hint: 'Practice by category', route: '/user-dashboard/0', tone: 'primary' },
    { icon: 'article', label: 'Community blogs', hint: 'Read and write', route: '/user-dashboard/view-all-blogs', tone: 'accent' },
    { icon: 'menu_book', label: 'Book store', hint: 'Notes and references', route: '/user-dashboard/view-books', tone: 'success' },
    { icon: 'person_outline', label: 'My profile', hint: 'Your learning identity', route: '/user-dashboard/view-profile', tone: 'warning' }
  ];

  constructor(
    private login: LoginService,
    private categoryService: CategoryService,
    private quizService: QuizService,
    private dashboardService: DashboardService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.user = this.login.getUser();
    this.loadStats();
    this.loadCategories();
    this.loadQuizzes();
  }

  get firstName(): string {
    return this.user?.firstName || this.user?.username || 'Learner';
  }

  get avatarUrl(): string {
    return profileImageUrl(this.user?.profile);
  }

  get initials(): string {
    const first = this.user?.firstName || this.user?.username || '?';
    const last = this.user?.lastName || '';
    return `${first.charAt(0)}${last.charAt(0)}`.toUpperCase();
  }

  private loadStats(): void {
    this.dashboardService.getStats().subscribe({
      next: (stats) => {
        this.stats = stats;
        this.loading = false;
      },
      error: () => { this.loading = false; }
    });
  }

  private loadCategories(): void {
    this.categoryService.categories().subscribe({
      next: (data: any) => this.categories = data as any[],
      error: () => this.snack.open('Could not load quiz categories', 'OK', { duration: 3000 })
    });
  }

  private loadQuizzes(): void {
    this.quizService.getActiveQuizzes().subscribe({
      next: (data: any) => this.quizzes = data as any[],
      error: () => { /* the welcome card still works without live quiz data */ }
    });
  }
}
