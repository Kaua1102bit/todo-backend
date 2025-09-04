import { IsString, IsOptional, MaxLength, IsIn } from 'class-validator';

export class UpdateTaskDto {
  @IsString()
  @IsOptional()
  @MaxLength(50)
  title?: string;

  @IsString()
  @IsOptional()
  @MaxLength(200)
  description?: string;

  @IsString()
  @IsOptional()
  @IsIn(['PENDING', 'IN_PROGRESS', 'DONE'])
  status?: string;
}
