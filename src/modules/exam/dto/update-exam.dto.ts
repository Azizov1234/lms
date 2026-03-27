import { PartialType } from '@nestjs/swagger';
import { CreateExamDto } from './create-exam.dto';
import { IsEnum } from 'class-validator';
import { ExamAnswer } from '@prisma/client';

export class UpdateExamDto extends PartialType(CreateExamDto) {
  @IsEnum(ExamAnswer)
  answer?: ExamAnswer;
}