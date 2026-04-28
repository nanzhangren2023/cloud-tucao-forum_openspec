import { Injectable } from '@angular/core';
import { io, Socket } from 'socket.io-client';
import { Observable, Subject } from 'rxjs';
import { Comment } from '../models';

@Injectable({
  providedIn: 'root'
})
export class SocketService {
  private socket: Socket;
  private newCommentSubject = new Subject<Comment>();
  private newLikeSubject = new Subject<{ targetId: string; targetType: string; likeCount: number }>();

  constructor() {
    this.socket = io('http://localhost:3000', {
      transports: ['websocket'],
    });

    this.socket.on('newComment', (comment: Comment) => {
      this.newCommentSubject.next(comment);
    });

    this.socket.on('likeUpdated', (data: { targetId: string; targetType: string; likeCount: number }) => {
      this.newLikeSubject.next(data);
    });

    this.socket.on('commentLikeUpdated', (data: { targetId: string; targetType: string; likeCount: number }) => {
      this.newLikeSubject.next(data);
    });
  }

  joinPost(postId: string): void {
    this.socket.emit('joinPost', { postId });
  }

  leavePost(postId: string): void {
    this.socket.emit('leavePost', { postId });
  }

  setAuthor(authorName: string): void {
    this.socket.emit('setAuthor', { authorName });
  }

  onNewComment(): Observable<Comment> {
    return this.newCommentSubject.asObservable();
  }

  onLikeUpdated(): Observable<{ targetId: string; targetType: string; likeCount: number }> {
    return this.newLikeSubject.asObservable();
  }

  disconnect(): void {
    this.socket.disconnect();
  }
}