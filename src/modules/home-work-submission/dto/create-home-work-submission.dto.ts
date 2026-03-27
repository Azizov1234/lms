import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateHomeWorkSubmissionDto {
  @IsInt()
  homeworkId: number;

  @IsOptional()
  @IsString()
  text?: string;

  @IsString()
  file: string;
}