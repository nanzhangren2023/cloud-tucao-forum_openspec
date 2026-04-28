import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Comment } from '../entities/comment.entity';
import { CreateCommentDto } from './dto';
import { PostsService } from '../posts/posts.service';

@Injectable()
export class CommentsService {
  constructor(
    @InjectRepository(Comment)
    private commentsRepository: Repository<Comment>,
    private postsService: PostsService,
  ) {}

  async create(createCommentDto: CreateCommentDto): Promise<Comment> {
    // Verify post exists
    await this.postsService.findOne(createCommentDto.postId);

    // If parentId is provided, verify parent comment exists
    if (createCommentDto.parentId) {
      const parentComment = await this.commentsRepository.findOne({
        where: { id: createCommentDto.parentId },
      });
      if (!parentComment) {
        throw new NotFoundException(`父评论 ID: ${createCommentDto.parentId} 不存在`);
      }
    }

    const comment = this.commentsRepository.create(createCommentDto);
    const savedComment = await this.commentsRepository.save(comment);

    // Increment post comment count
    await this.postsService.incrementCommentCount(createCommentDto.postId);

    return savedComment;
  }

  async findByPostId(postId: string): Promise<Comment[]> {
    const comments = await this.commentsRepository.find({
      where: { postId },
      order: { createdAt: 'ASC' },
      relations: ['likes'],
    });

    // Build tree structure
    return this.buildCommentTree(comments);
  }

  async remove(id: string): Promise<void> {
    const comment = await this.commentsRepository.findOne({
      where: { id },
    });
    if (!comment) {
      throw new NotFoundException(`评论 ID: ${id} 不存在`);
    }

    // Get post before deletion for count decrement
    const postId = comment.postId;

    await this.commentsRepository.remove(comment);

    // Decrement post comment count
    await this.postsService.decrementCommentCount(postId);
  }

  async findOne(id: string): Promise<Comment> {
    const comment = await this.commentsRepository.findOne({
      where: { id },
      relations: ['post', 'likes'],
    });
    if (!comment) {
      throw new NotFoundException(`评论 ID: ${id} 不存在`);
    }
    return comment;
  }

  async incrementLikeCount(id: string): Promise<void> {
    await this.commentsRepository.increment({ id }, 'likeCount', 1);
  }

  async decrementLikeCount(id: string): Promise<void> {
    await this.commentsRepository.decrement({ id }, 'likeCount', 1);
  }

  private buildCommentTree(comments: Comment[]): Comment[] {
    const commentMap = new Map<string, Comment>();
    const rootComments: Comment[] = [];

    // First pass: create map
    comments.forEach(comment => {
      comment.replies = [];
      commentMap.set(comment.id, comment);
    });

    // Second pass: build tree
    comments.forEach(comment => {
      if (comment.parentId) {
        const parent = commentMap.get(comment.parentId);
        if (parent) {
          parent.replies.push(comment);
        }
      } else {
        rootComments.push(comment);
      }
    });

    return rootComments;
  }
}