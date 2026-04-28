import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-create-post',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, QuillModule],
  templateUrl: './create-post.component.html',
  styleUrl: './create-post.component.scss'
})
export class CreatePostComponent {
  title = '';
  content = '';
  authorName = '';
  submitting = false;

  quillModules = {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      ['link']
    ]
  };

  constructor(
    private apiService: ApiService,
    private router: Router
  ) {}

  submit(): void {
    if (!this.title.trim() || !this.content.trim() || !this.authorName.trim()) {
      return;
    }

    this.submitting = true;
    this.apiService.createPost({
      title: this.title,
      content: this.content,
      authorName: this.authorName
    }).subscribe({
      next: (post) => {
        this.router.navigate(['/post', post.id]);
      },
      error: (err) => {
        console.error('Failed to create post:', err);
        this.submitting = false;
      }
    });
  }
}