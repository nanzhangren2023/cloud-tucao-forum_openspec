import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { SocketService } from '../../services/socket.service';
import { Post, Comment } from '../../models';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.scss'
})
export class PostDetailComponent implements OnInit, OnDestroy {
  post: Post | null = null;
  comments: Comment[] = [];
  newComment = '';
  authorName = '';
  replyingTo: Comment | null = null;
  loading = true;
  liked = false;

  private subscriptions: Subscription[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private apiService: ApiService,
    private socketService: SocketService
  ) {}

  ngOnInit(): void {
    const postId = this.route.snapshot.paramMap.get('id');
    if (postId) {
      this.loadPost(postId);
      this.loadComments(postId);
      this.socketService.joinPost(postId);
      this.setupSocketListeners();
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.post) {
      this.socketService.leavePost(this.post.id);
    }
  }

  loadPost(id: string): void {
    this.apiService.getPost(id).subscribe({
      next: (post) => {
        this.post = post;
        this.loading = false;
        this.checkLikeStatus();
      },
      error: () => {
        this.router.navigate(['/']);
      }
    });
  }

  loadComments(postId: string): void {
    this.apiService.getCommentsByPost(postId).subscribe({
      next: (comments) => {
        this.comments = comments;
      }
    });
  }

  checkLikeStatus(): void {
    if (this.post) {
      this.apiService.getLikeStatus(this.post.id, 'post').subscribe({
        next: (response) => {
          this.liked = response.liked;
        }
      });
    }
  }

  setupSocketListeners(): void {
    this.subscriptions.push(
      this.socketService.onNewComment().subscribe(comment => {
        if (comment.postId === this.post?.id) {
          this.loadComments(comment.postId);
          if (this.post) {
            this.post.commentCount++;
          }
        }
      }),
      this.socketService.onLikeUpdated().subscribe(data => {
        if (this.post && data.targetId === this.post.id) {
          this.post.likeCount = data.likeCount;
        }
      })
    );
  }

  toggleLike(): void {
    if (!this.post) return;

    if (this.liked) {
      // Unlike - need to get like id first, simplified for now
      // In real app, we'd track the like id
    } else {
      this.apiService.like(this.post.id, 'post').subscribe({
        next: () => {
          this.liked = true;
          if (this.post) this.post.likeCount++;
        }
      });
    }
  }

  submitComment(): void {
    if (!this.newComment.trim() || !this.authorName.trim() || !this.post) return;

    this.apiService.createComment({
      content: this.newComment,
      postId: this.post.id,
      authorName: this.authorName,
      parentId: this.replyingTo?.id
    }).subscribe({
      next: () => {
        this.newComment = '';
        this.replyingTo = null;
        this.loadComments(this.post!.id);
      }
    });
  }

  replyTo(comment: Comment): void {
    this.replyingTo = comment;
  }

  cancelReply(): void {
    this.replyingTo = null;
  }

  deletePost(): void {
    if (!this.post || !confirm('确定要删除这个帖子吗？')) return;

    this.apiService.deletePost(this.post.id).subscribe({
      next: () => {
        this.router.navigate(['/']);
      },
      error: (err) => {
        console.error('Failed to delete post:', err);
      }
    });
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleDateString('zh-CN', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  }
}