import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { ActivatedRoute, Router } from '@angular/router';
import Swal from 'sweetalert2';
import { CommentService } from '../../../services/comment.service';
import { LoginService } from '../../../services/login.service';
import { PostService } from '../../../services/post.service';

@Component({
  selector: 'app-view-post',
  templateUrl: './view-post.component.html',
  styleUrl: './view-post.component.css'
})
export class ViewPostComponent implements OnInit {
  postId = this.route.snapshot.params['id'];
  postData: any = null;
  comments: any[] = [];
  existingImage: string | null = null;
  loading = true;
  commentForm!: FormGroup;

  constructor(
    private postService: PostService,
    private route: ActivatedRoute,
    private router: Router,
    private snack: MatSnackBar,
    private fb: FormBuilder,
    private commentService: CommentService,
    private login: LoginService
  ) {}

  ngOnInit(): void {
    this.commentForm = this.fb.group({
      postedBy: [this.login.getUser()?.username ?? '', Validators.required],
      content: ['', Validators.required]
    });
    this.getPostById();
  }

  getPostById(): void {
    this.postService.getPostById(this.postId).subscribe({
      next: (res: any) => {
        this.existingImage = 'data:image/jpeg;base64,' + res.dto?.byteImg;
        this.postData = res;
        this.loading = false;
        this.getCommentsByPost();
      },
      error: () => {
        this.loading = false;
        this.snack.open('Could not load this post', 'OK', { duration: 4000 });
      }
    });
  }

  publishComment(): void {
    if (this.commentForm.invalid) {
      this.commentForm.markAllAsTouched();
      return;
    }
    const { postedBy, content } = this.commentForm.value;
    this.commentService.createComment(this.postId, postedBy, content).subscribe({
      next: () => {
        this.commentForm.get('content')?.reset('');
        this.snack.open('Comment published', 'OK', { duration: 3000 });
        this.getCommentsByPost();
      },
      error: () => this.snack.open('Could not publish your comment', 'OK', { duration: 4000 })
    });
  }

  getCommentsByPost(): void {
    this.commentService.getAllCommentsByPost(this.postId).subscribe({
      next: (res: any) => this.comments = res as any[],
      error: () => { /* keep the post visible even if comments fail */ }
    });
  }

  deletePost(): void {
    void Swal.fire({
      title: 'Delete this post?',
      text: 'Its comments will be removed too.',
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Delete',
      confirmButtonColor: '#ef4444'
    }).then((result) => {
      if (!result.isConfirmed) {
        return;
      }
      this.postService.deletPost(this.postId).subscribe({
        next: () => {
          this.snack.open('Post deleted', 'OK', { duration: 3000 });
          void this.router.navigateByUrl('/admin/view-all-blogs');
        },
        error: () => this.snack.open('Could not delete the post', 'OK', { duration: 4000 })
      });
    });
  }
}
