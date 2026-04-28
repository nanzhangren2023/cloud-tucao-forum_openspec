import { IsNotEmpty, IsString, IsIn, IsUUID } from 'class-validator';

export class CreateLikeDto {
  @IsNotEmpty()
  @IsUUID()
  targetId: string;

  @IsNotEmpty()
  @IsIn(['post', 'comment'])
  targetType: 'post' | 'comment';
}