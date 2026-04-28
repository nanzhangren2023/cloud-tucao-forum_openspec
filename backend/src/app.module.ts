import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { PostsModule } from './posts/posts.module';
import { CommentsModule } from './comments/comments.module';
import { LikesModule } from './likes/likes.module';
import { EventsModule } from './events/events.module';
import { Post } from './entities/post.entity';
import { Comment } from './entities/comment.entity';
import { Like } from './entities/like.entity';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    TypeOrmModule.forRoot({
      type: 'sqljs',
      autoSave: true,
      location: './database/forum.db',
      entities: [Post, Comment, Like],
      synchronize: true,
      logging: false,
    }),
    TypeOrmModule.forFeature([Post, Comment, Like]),
    PostsModule,
    CommentsModule,
    LikesModule,
    EventsModule,
  ],
})
export class AppModule {}