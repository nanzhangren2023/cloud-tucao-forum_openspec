import { Injectable, NotFoundException, BadRequestException, ConflictException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Like } from '../entities/like.entity';
import { CreateLikeDto } from './dto';
import { PostsService } from '../posts/posts.service';
import { CommentsService } from '../comments/comments.service';

@Injectable()
export class LikesService {
  constructor(
    @InjectRepository(Like)
    private likesRepository: Repository<Like>,
    private postsService: PostsService,
    private commentsService: CommentsService,
  ) {}

  async create(createLikeDto: CreateLikeDto): Promise<Like> {
    const { targetId, targetType } = createLikeDto;

    // Verify target exists
    if (targetType === 'post') {
      await this.postsService.findOne(targetId);
    } else {
      await this.commentsService.findOne(targetId);
    }

    // Check if already liked
    const existingLike = await this.likesRepository.findOne({
      where: { targetId, targetType },
    });

    if (existingLike) {
      throw new ConflictException('已经点赞过');
    }

    const like = this.likesRepository.create(createLikeDto);
    const savedLike = await this.likesRepository.save(like);

    // Increment target like count
    if (targetType === 'post') {
      await this.postsService.incrementLikeCount(targetId);
    } else {
      await this.commentsService.incrementLikeCount(targetId);
    }

    return savedLike;
  }

  async remove(id: string): Promise<void> {
    const like = await this.likesRepository.findOne({ where: { id } });
    if (!like) {
      throw new NotFoundException(`点赞 ID: ${id} 不存在`);
    }

    const { targetId, targetType } = like;

    await this.likesRepository.remove(like);

    // Decrement target like count
    if (targetType === 'post') {
      await this.postsService.decrementLikeCount(targetId);
    } else {
      await this.commentsService.decrementLikeCount(targetId);
    }
  }

  async getLikeStatus(targetId: string, targetType: string): Promise<{ liked: boolean }> {
    const like = await this.likesRepository.findOne({
      where: { targetId, targetType },
    });
    return { liked: !!like };
  }

  async findByTarget(targetId: string, targetType: string): Promise<Like[]> {
    return this.likesRepository.find({
      where: { targetId, targetType },
    });
  }
}