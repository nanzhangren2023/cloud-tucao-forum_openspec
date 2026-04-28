import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Post } from '../entities/post.entity';
import { CreatePostDto, UpdatePostDto } from './dto';

@Injectable()
export class PostsService {
  constructor(
    @InjectRepository(Post)
    private postsRepository: Repository<Post>,
  ) {}

  async create(createPostDto: CreatePostDto): Promise<Post> {
    const post = this.postsRepository.create(createPostDto);
    return this.postsRepository.save(post);
  }

  async findAll(page: number = 1, limit: number = 10): Promise<{ data: Post[]; total: number }> {
    const [data, total] = await this.postsRepository.findAndCount({
      order: { createdAt: 'DESC' },
      skip: (page - 1) * limit,
      take: limit,
    });
    return { data, total };
  }

  async findOne(id: string): Promise<Post> {
    const post = await this.postsRepository.findOne({
      where: { id },
      relations: ['comments', 'likes'],
    });
    if (!post) {
      throw new NotFoundException(`帖子 ID: ${id} 不存在`);
    }
    return post;
  }

  async update(id: string, updatePostDto: UpdatePostDto): Promise<Post> {
    const post = await this.findOne(id);
    Object.assign(post, updatePostDto);
    return this.postsRepository.save(post);
  }

  async remove(id: string): Promise<void> {
    const post = await this.findOne(id);
    await this.postsRepository.remove(post);
  }

  async incrementLikeCount(id: string): Promise<void> {
    await this.postsRepository.increment({ id }, 'likeCount', 1);
  }

  async decrementLikeCount(id: string): Promise<void> {
    await this.postsRepository.decrement({ id }, 'likeCount', 1);
  }

  async incrementCommentCount(id: string): Promise<void> {
    await this.postsRepository.increment({ id }, 'commentCount', 1);
  }

  async decrementCommentCount(id: string): Promise<void> {
    await this.postsRepository.decrement({ id }, 'commentCount', 1);
  }
}