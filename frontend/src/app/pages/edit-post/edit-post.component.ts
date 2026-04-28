import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { QuillModule } from 'ngx-quill';
import { ApiService } from '../../services/api.service';

@Component({
  selector: 'app-edit-post',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule, QuillModule],
  templateUrl: './edit-post.component.html',
  styleUrl: './edit-post.component.scss'
})
export class EditPostComponent implements OnInit {
  title = '';
  content = '';
  postId = '';
  loading = true;
  saving = false;

  quillModules = {
    toolbar: [
      ['bold', 'italic', 'underline'],
      [{ 'list': 'ordered' }, { 'list': 'bullet' }],
      ['link']
    ]
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService
  ) {}

  ngOnInit(): void {
    this.postId = this.route.snapshot.paramMap.get('id') || '';
    if (this.postId) {
      this.loadPost();
    }
  }

  loadPost(): void {
    this.apiService.getPost(this.postId).subscribe({
      next: (post) => {
        this.title = post.title;
        this.content = post.content;
        this.loading = false;
      },
      error: () => {
        this.router.navigate(['/']);
      }
    });
  }

  save(): void {
    if (!this.title.trim() || !this.content.trim()) {
      return;
    }

    this.saving = true;
    this.apiService.updatePost(this.postId, {
      title: this.title,
      content: this.content
    }).subscribe({
      next: (post) => {
        this.router.navigate(['/post', post.id]);
      },
      error: (err) => {
        console.error('Failed to update post:', err);
        this.saving = false;
      }
    });
  }
}