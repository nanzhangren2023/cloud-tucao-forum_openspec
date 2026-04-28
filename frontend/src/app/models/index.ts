export interface Post {
  id: string;
  title: string;
  content: string;
  authorName: string;
  createdAt: string;
  updatedAt: string;
  likeCount: number;
  commentCount: number;
}

export interface Comment {
  id: string;
  content: string;
  postId: string;
  authorName: string;
  createdAt: string;
  parentId: string | null;
  likeCount: number;
  replies: Comment[];
}

export interface Like {
  id: string;
  targetId: string;
  targetType: 'post' | 'comment';
  createdAt: string;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
}