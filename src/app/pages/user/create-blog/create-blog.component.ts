import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Router } from '@angular/router';
import { LoginService } from '../../../services/login.service';
import { PostService } from '../../../services/post.service';

@Component({
  selector: 'app-create-blog',
  templateUrl: './create-blog.component.html',
  styleUrl: './create-blog.component.css'
})
export class CreateBlogComponent {
  postForm!: FormGroup;
  tags: string[] = [];
  selectedFile: File | null = null;
  imagePreview: string | ArrayBuffer | null = null;
  submitting = false;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private snack: MatSnackBar,
    private postService: PostService,
    private login: LoginService
  ) {}

  ngOnInit(): void {
    this.postForm = this.fb.group({
      name: ['', Validators.required],
      content: ['', [Validators.required, Validators.maxLength(5000)]],
      postedBy: [this.login.getUser()?.username ?? '', Validators.required],
      tags: ['']
    });
  }

  onFileSelected(event: any): void {
    const file = event.target.files?.[0];
    if (!file?.type.startsWith('image/')) {
      this.snack.open('Please choose an image file', 'OK', { duration: 3000 });
      return;
    }
    this.selectedFile = file;
    const reader = new FileReader();
    reader.onload = () => this.imagePreview = reader.result;
    reader.readAsDataURL(file);
  }

  add(event: any): void {
    const value = (event.value || '').trim();
    if (value && !this.tags.includes(value)) {
      this.tags.push(value);
    }
    event.chipInput!.clear();
    this.postForm.get('tags')?.setValue(this.tags.length ? this.tags.join(',') : '');
  }

  remove(tag: string): void {
    const index = this.tags.indexOf(tag);
    if (index >= 0) {
      this.tags.splice(index, 1);
      this.postForm.get('tags')?.setValue(this.tags.length ? this.tags.join(',') : '');
    }
  }

  createPost(): void {
    if (this.postForm.invalid || !this.selectedFile) {
      this.postForm.markAllAsTouched();
      this.snack.open('Add a title, content, author, tag and cover image', 'OK', { duration: 4000 });
      return;
    }

    const formData = new FormData();
    formData.append('img', this.selectedFile);
    formData.append('name', this.postForm.value.name);
    formData.append('content', this.postForm.value.content);
    formData.append('postedBy', this.postForm.value.postedBy);
    this.tags.forEach(tag => formData.append('tags', tag));

    this.submitting = true;
    this.postService.creatPost(formData).subscribe({
      next: () => {
        this.submitting = false;
        this.snack.open('Post published', 'OK', { duration: 4000 });
        void this.router.navigateByUrl('/user-dashboard/view-all-blogs');
      },
      error: () => {
        this.submitting = false;
        this.snack.open('Could not publish the post. Try again.', 'OK', { duration: 5000 });
      }
    });
  }
}
