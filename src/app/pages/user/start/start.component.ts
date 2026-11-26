import { LocationStrategy } from '@angular/common';
import { Component, OnDestroy, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import { QuestionService } from '../../../services/question.service';

@Component({
  selector: 'app-start',
  templateUrl: './start.component.html',
  styleUrl: './start.component.css'
})
export class StartComponent implements OnInit, OnDestroy {
  qid: any;
  questions: any[] = [];
  marksGot = 0;
  correctAnswers = 0;
  attempted = 0;
  isSubmit = false;
  loading = true;
  timer = 0;
  totalSeconds = 0;

  private timerHandle: any = null;
  private submitting = false;

  constructor(
    private locationStrategy: LocationStrategy,
    private route: ActivatedRoute,
    private router: Router,
    private questionService: QuestionService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.preventBackButton();
    this.qid = this.route.snapshot.params['qid'];
    this.loadQuestions();
  }

  ngOnDestroy(): void {
    this.clearTimer();
  }

  loadQuestions(): void {
    this.questionService.getQuestionOfQuizForTest(this.qid).subscribe({
      next: (data: any) => {
        this.questions = data as any[];
        this.totalSeconds = Math.max(this.questions.length, 1) * 2 * 60;
        this.timer = this.totalSeconds;
        this.loading = false;
        this.startTimer();
      },
      error: () => {
        this.loading = false;
        this.snack.open('Could not load the questions', 'OK', { duration: 4000 });
      }
    });
  }

  private preventBackButton(): void {
    history.pushState(null, '', location.href);
    this.locationStrategy.onPopState(() => history.pushState(null, '', location.href));
  }

  indexToString(index: number): string {
    return String(index);
  }

  submitQuiz(): void {
    void Swal.fire({
      title: 'Submit your quiz?',
      text: 'You won’t be able to change your answers after this.',
      icon: 'question',
      showCancelButton: true,
      confirmButtonText: 'Submit quiz',
      confirmButtonColor: '#6366f1'
    }).then((result) => {
      if (result.isConfirmed) {
        this.evalQuiz();
      }
    });
  }

  private startTimer(): void {
    this.clearTimer();
    this.timerHandle = window.setInterval(() => {
      if (this.timer <= 0) {
        this.clearTimer();
        this.evalQuiz();
      } else {
        this.timer--;
      }
    }, 1000);
  }

  private clearTimer(): void {
    if (this.timerHandle !== null) {
      clearInterval(this.timerHandle);
      this.timerHandle = null;
    }
  }

  getFormattedTime(): string {
    const minutes = Math.floor(this.timer / 60);
    const seconds = this.timer % 60;
    return `${this.pad(minutes)}:${this.pad(seconds)}`;
  }

  private pad(value: number): string {
    return value < 10 ? `0${value}` : `${value}`;
  }

  get progress(): number {
    if (!this.totalSeconds) {
      return 0;
    }
    return Math.max(0, Math.min(100, (this.timer / this.totalSeconds) * 100));
  }

  get answeredCount(): number {
    return this.questions.filter(q => q.givenAnswer).length;
  }

  evalQuiz(): void {
    if (this.submitting) {
      return;
    }
    this.submitting = true;
    this.clearTimer();

    this.questionService.evalQuiz(this.questions).subscribe({
      next: (data: any) => {
        this.marksGot = parseFloat(Number(data.marksGot).toFixed(2));
        this.correctAnswers = data.correctAnswers;
        this.attempted = data.attempted;
        this.isSubmit = true;
        this.submitting = false;
        window.scrollTo({ top: 0, behavior: 'smooth' });
      },
      error: () => {
        this.submitting = false;
        this.snack.open('Could not evaluate your quiz. Please try again.', 'OK', { duration: 5000 });
      }
    });
  }

  printPage(): void {
    window.print();
  }

  backToQuizzes(): void {
    void this.router.navigate(['/user-dashboard/0']);
  }
}
