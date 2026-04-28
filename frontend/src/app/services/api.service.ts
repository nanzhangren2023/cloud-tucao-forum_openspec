import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Post, Comment, Like, PaginatedResponse } from '../models';

@Injectable({
  providedIn: 'root'
})
export class ApiService {
  private baseUrl = 'http://localhost:3000/api';

  constructor(private http: HttpClient) {}

  // Posts
  getPosts(page: number = 1, limit: number = 10): Observable<PaginatedResponse<Post>> {
    const params = new HttpParams()
      .set('page', page.toString())
      .set('limit', limit.toString());
    return this.http.get<PaginatedResponse<Post>>(`${this.baseUrl}/posts`, { params });
  }

  getPost(id: string): Observable<Post> {
    return this.http.get<Post>(`${this.baseUrl}/posts/${id}`);
  }

  createPost(data: { title: string; content: string; authorName: string }): Observable<Post> {
    return this.http.post<Post>(`${this.baseUrl}/posts`, data);
  }

  updatePost(id: string, data: { title?: string; content?: string }): Observable<Post> {
    return this.http.patch<Post>(`${this.baseUrl}/posts/${id}`, data);
  }

  deletePost(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/posts/${id}`);
  }

  // Comments
  getCommentsByPost(postId: string): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.baseUrl}/comments/post/${postId}`);
  }

  createComment(data: { content: string; postId: string; authorName: string; parentId?: string }): Observable<Comment> {
    return this.http.post<Comment>(`${this.baseUrl}/comments`, data);
  }

  deleteComment(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/comments/${id}`);
  }

  // Likes
  like(targetId: string, targetType: 'post' | 'comment'): Observable<Like> {
    return this.http.post<Like>(`${this.baseUrl}/likes`, { targetId, targetType });
  }

  unlike(id: string): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/likes/${id}`);
  }

  getLikeStatus(targetId: string, targetType: string): Observable<{ liked: boolean }> {
    return this.http.get<{ liked: boolean }>(`${this.baseUrl}/likes/status/${targetType}/${targetId}`);
  }
}