import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateStudentExamQuestionDto } from './dto/create-student-exam-question.dto';
import { UserRole } from '@prisma/client';
import { ReviewStudentExamQuestionDto } from './dto/update-student-exam-question.dto';

@Injectable()
export class StudentExamQuestionService {
  constructor(private prisma: PrismaService) { }

  async create(userId: number, dto: CreateStudentExamQuestionDto) {
    const exam = await this.prisma.exam.findUnique({
      where: { id: dto.examId },
    });
    if (!exam) throw new NotFoundException('Exam topilmadi');

    return this.prisma.studentExamQuestion.create({
      data: {
        examId: dto.examId,
        userId,
        answer: dto.answer,
        sectionLessonId: dto.sectionLessonId,
        isCorrect: false,
      },
    });
  }

  async remove(userId: number, id: number) {
    const question = await this.prisma.studentExamQuestion.findUnique({
      where: { id },
    });
    if (!question) throw new NotFoundException('Student exam question topilmadi');
    if (question.userId !== userId) throw new ForbiddenException('Bu sizga tegishli emas');

    return this.prisma.studentExamQuestion.delete({
      where: { id },
    });
  }

  async findAll() {
    return this.prisma.studentExamQuestion.findMany({
      include: {
        exam: { select: { id: true, question: true, variantA: true, variantB: true, variantC: true, variantD: true } },
        // user: { select: { id: true, fullName: true } }
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const question = await this.prisma.studentExamQuestion.findUnique({
      where: { id },
      include: {
        exam: { select: { id: true, question: true, variantA: true, variantB: true, variantC: true, variantD: true } },
      },
    });
    if (!question) throw new NotFoundException('Student exam question topilmadi');
    return question;
  }

  async reviewByAdmin(id: number, isCorrect: ReviewStudentExamQuestionDto, role: UserRole) {
    if (!(role === UserRole.ADMIN || role === UserRole.SUPERADMIN || role === UserRole.MENTOR)) {
      throw new ForbiddenException('Faqat admin, superadmin yoki mentor review qilishi mumkin');
    }

    const submission = await this.prisma.studentExamQuestion.findUnique({
      where: { id },
    });

    if (!submission) throw new NotFoundException('Student javobi topilmadi');

    return this.prisma.studentExamQuestion.update({
      where: { id },
      data: { isCorrect:isCorrect.isCorrect},
    });
  }
}