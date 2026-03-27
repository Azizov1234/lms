import { ApiProperty } from '@nestjs/swagger';
import { IsBoolean } from 'class-validator';

export class ReviewStudentExamQuestionDto {
  @ApiProperty({ description: 'Student javobi togri yoki notogri ekanligini belgilash', example: true })
  @IsBoolean()
  isCorrect: boolean;
}