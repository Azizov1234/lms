import { IsString, IsEnum, IsInt } from 'class-validator';
import { ExamAnswer } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateExamDto {
    @ApiProperty()
  @IsString()
  question: string;
    @ApiProperty()

  @IsString()
  variantA: string;
    @ApiProperty()

  @IsString()
  variantB: string;
    @ApiProperty()

  @IsString()
  variantC: string;
    @ApiProperty()

  @IsString()
  variantD: string;
    @ApiProperty()

  @IsEnum(ExamAnswer)
  answer: ExamAnswer;
    @ApiProperty()

  @IsInt()
  sectionLessonId: number;
}