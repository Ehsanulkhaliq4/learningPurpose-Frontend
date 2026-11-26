import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { QuestionService } from '../../../services/question.service';

@Component({
  selector: 'app-update-question',
  templateUrl: './update-question.component.html',
  styleUrl: './update-question.component.css'
})
export class UpdateQuestionComponent implements OnInit {
  readonly Editor = ClassicEditor;
  quesId: any;
  loading = true;
  submitting = false;

  question = {
    quiz: { qId: '' },
    content: '',
    option1: '',
    option2: '',
    option3: '',
    option4: '',
    answer: ''
  };

  constructor(
    private questionService: QuestionService,
    private route: ActivatedRoute,
    private router: Router,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.quesId = this.route.snapshot.params['quesId'];
    this.questionService.getQuestionById(this.quesId).subscribe({
      next: (data: any) => {
        this.question = data;
        this.loading = false;
      },
      error: () => {
        this.loading = false;
        this.snack.open('Could not load this question', 'OK', { duration: 4000 });
      }
    });
  }

  updatedQuestion(): void {
    if (!this.question.content.replace(/<[^>]*>/g, '').trim() || !this.question.option1?.trim()
      || !this.question.option2?.trim() || !this.question.option3?.trim() || !this.question.answer?.trim()) {
      this.snack.open('Please complete the question, options and answer', 'OK', { duration: 4000 });
      return;
    }

    this.submitting = true;
    this.questionService.updateQuestion(this.question).subscribe({
      next: () => {
        this.submitting = false;
        void Swal.fire({
          title: 'Question updated',
          icon: 'success',
          confirmButtonColor: '#6366f1'
        }).then(() => {
          const qid = this.question.quiz?.qId;
          if (qid) {
            void this.router.navigate(['/admin/view-questions', qid]);
          } else {
            void this.router.navigate(['/admin/quizzes']);
          }
        });
      },
      error: () => {
        this.submitting = false;
        this.snack.open('Could not update the question', 'OK', { duration: 4000 });
      }
    });
  }
}
