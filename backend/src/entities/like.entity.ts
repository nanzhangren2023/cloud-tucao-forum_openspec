import { Entity, PrimaryGeneratedColumn, Column, CreateDateColumn, ManyToOne, JoinColumn, Unique } from 'typeorm';
import { Post } from './post.entity';
import { Comment } from './comment.entity';

@Entity('likes')
@Unique(['targetId', 'targetType'])
export class Like {
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Column()
  targetId: string;

  @Column()
  targetType: string; // 'post' or 'comment'

  @CreateDateColumn()
  createdAt: Date;

  @ManyToOne(() => Post, post => post.likes, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'targetId' })
  post: Post;

  @ManyToOne(() => Comment, comment => comment.likes, { onDelete: 'CASCADE', nullable: true })
  @JoinColumn({ name: 'targetId' })
  comment: Comment;
}