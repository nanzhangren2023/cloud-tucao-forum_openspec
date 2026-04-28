import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Post } from '../entities/post.entity';
import { Comment } from '../entities/comment.entity';
import { Like } from '../entities/like.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      type: 'sqljs',
      autoSave: true,
      location: './database/forum.db',
      entities: [Post, Comment, Like],
      synchronize: true,
      logging: false,
    }),
    TypeOrmModule.forFeature([Post, Comment, Like]),
  ],
  exports: [TypeOrmModule],
})
export class PrismaModule {}