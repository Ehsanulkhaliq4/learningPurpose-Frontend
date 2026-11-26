import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { MatSnackBar } from '@angular/material/snack-bar';
import Swal from 'sweetalert2';
import ClassicEditor from '@ckeditor/ckeditor5-build-classic';
import { QuestionService } from '../../../services/question.service';

@Component({
  selector: 'app-add-question',
  templateUrl: './add-question.component.html',
  styleUrl: './add-question.component.css'
})
export class AddQuestionComponent implements OnInit {
  readonly Editor = ClassicEditor;
  qId: any;
  qTitle: any;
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
    private route: ActivatedRoute,
    private router: Router,
    private questionService: QuestionService,
    private snack: MatSnackBar
  ) {}

  ngOnInit(): void {
    this.qId = this.route.snapshot.params['qid'];
    this.qTitle = this.route.snapshot.params['title'];
    this.question.quiz['qId'] = this.qId;
  }

  formSubmit(): void {
    const missing = [
      this.question.content.replace(/<[^>]*>/g, '').trim() ? '' : 'question text',
      this.question.option1.trim() ? '' : 'option 1',
      this.question.option2.trim() ? '' : 'option 2',
      this.question.option3.trim() ? '' : 'option 3',
      this.question.answer.trim() ? '' : 'correct answer'
    ].filter(Boolean);

    if (missing.length) {
      this.snack.open(`Please fill in: ${missing.join(', ')}`, 'OK', { duration: 4000 });
      return;
    }

    this.submitting = true;
    this.questionService.addQuestion(this.question).subscribe({
      next: () => {
        this.submitting = false;
        void Swal.fire({
          title: 'Question added',
          text: 'Add another one, or go back when you’re done.',
          icon: 'success',
          confirmButtonText: 'Keep adding',
          showCancelButton: true,
          cancelButtonText: 'Back to questions',
          confirmButtonColor: '#6366f1'
        }).then((result) => {
          if (result.dismiss) {
            void this.router.navigate(['/admin/view-questions', this.qId, this.qTitle]);
          } else {
            this.resetForm();
          }
        });
      },
      error: () => {
        this.submitting = false;
        this.snack.open('Could not save the question', 'OK', { duration: 4000 });
      }
    });
  }

  private resetForm(): void {
    this.question.content = '';
    this.question.option1 = '';
    this.question.option2 = '';
    this.question.option3 = '';
    this.question.option4 = '';
    this.question.answer = '';
  }
}
