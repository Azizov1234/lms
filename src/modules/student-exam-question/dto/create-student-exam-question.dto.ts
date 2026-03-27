import { IsInt, IsEnum } from 'class-validator';
import { ExamAnswer } from '@prisma/client';
import { ApiProperty } from '@nestjs/swagger';

export class CreateStudentExamQuestionDto {
    @ApiProperty()
    @IsInt()
    examId: number;

    @ApiProperty()

    @IsEnum(ExamAnswer)
    answer: ExamAnswer;

    @ApiProperty()

    @IsInt()
    sectionLessonId: number;
}