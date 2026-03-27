import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsBoolean } from 'class-validator';

export class CreateExamResultDto {
  @ApiProperty({ example: 1, description: 'SectionLesson ID' })
  @IsInt()
  sectionLessonId: number;

  @ApiProperty({ example: 1, description: 'Student user ID' })
  @IsInt()
  userId: number;

  @ApiProperty({ example: true, description: 'Imtihon o‘tildi (pass/fail)' })
  @IsBoolean()
  passed: boolean;

  @ApiProperty({ example: 7, description: 'To‘g‘ri javoblar soni' })
  @IsInt()
  corrects: number;

  @ApiProperty({ example: 3, description: 'Noto‘g‘ri javoblar soni' })
  @IsInt()
  wrongs: number;
}