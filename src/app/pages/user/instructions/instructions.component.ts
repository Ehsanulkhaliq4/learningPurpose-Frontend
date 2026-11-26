import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import { QuizService } from '../../../services/quiz.service';

@Component({
  selector: 'app-instructions',
  templateUrl: './instructions.component.html',
  styleUrl: './instructions.component.css'
})
export class InstructionsComponent implements OnInit {
  qid: any;
  quiz: any = null;
  loading = true;
  starting = false;

  constructor(
    private route: ActivatedRoute,
    private quizService: QuizService,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.qid = this.route.snapshot.params['qid'];
    this.quizService.getQuiz(this.qid).subscribe({
      next: (data: any) => {
        this.quiz = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snack.open('Could not load this quiz', 'OK', { duration: 4000 });
      }
    });
  }

  startQuiz(): void {
    this.starting = true;
    void Swal.fire({
      title: 'Ready to begin?',
      text: 'The timer starts as soon as you continue. You cannot pause once it begins.',
      icon: 'info',
      showCancelButton: true,
      confirmButtonText: 'Start quiz',
      confirmButtonColor: '#6366f1'
    }).then((result) => {
      this.starting = false;
      if (result.isConfirmed) {
        void this.router.navigate(['/start', this.qid]);
      }
    });
  }
}
