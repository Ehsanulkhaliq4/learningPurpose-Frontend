import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import { CategoryService } from '../../../services/category.service';
import { DashboardService, DashboardStats } from '../../../services/dashboard.service';
import { LoginService } from '../../../services/login.service';
import { QuizService } from '../../../services/quiz.service';

@Component({
  selector: 'app-load-quiz',
  templateUrl: './load-quiz.component.html',
  styleUrl: './load-quiz.component.css'
})
export class LoadQuizComponent implements OnInit {
  catId: any = 0;
  quizzes: any[] = [];
  categoryName = 'All quizzes';
  stats: DashboardStats | null = null;
  loading = true;
  firstName = '';

  constructor(
    private route: ActivatedRoute,
    private quizService: QuizService,
    private categoryService: CategoryService,
    private dashboardService: DashboardService,
    private login: LoginService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.firstName = this.login.getUser()?.firstName ?? this.login.getUser()?.username ?? 'there';

    this.dashboardService.getStats().subscribe({
      next: (stats) => this.stats = stats,
      error: () => { /* stats are optional */ }
    });

    this.route.params.subscribe((params) => {
      this.catId = params['catId'];
      this.loading = true;

      if (this.catId == 0) {
        this.quizService.getActiveQuizzes().subscribe({
          next: (data: any) => {
            this.quizzes = data as any[];
            this.loading = false;
          },
          error: () => this.handleError()
        });
      } else {
        this.categoryService.categories().subscribe({
          next: (categories: any) => {
            this.categoryName = categories.find((c: any) => c.cid == this.catId)?.title ?? 'Category quizzes';
          },
          error: () => { /* keep the generic title */ }
        });
        this.quizService.getActiveQuizzesOfCategory(this.catId).subscribe({
          next: (data: any) => {
            this.quizzes = data as any[];
            this.loading = false;
          },
          error: () => this.handleError()
        });
      }
    });
  }

  private handleError(): void {
    this.loading = false;
    this.quizzes = [];
    this.snack.open('Could not load quizzes right now', 'OK', { duration: 4000 });
  }
}
