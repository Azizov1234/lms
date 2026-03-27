import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateExamDto } from './dto/create-exam.dto';
import { UpdateExamDto } from './dto/update-exam.dto';

@Injectable()
export class ExamService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateExamDto) {
    const section = await this.prisma.sectionLesson.findUnique({
      where: { id: dto.sectionLessonId },
    });
    if (!section) throw new NotFoundException('SectionLesson topilmadi');

    return this.prisma.exam.create({
      data: { ...dto },
    });
  }

  async update(id: number, dto: UpdateExamDto) {
    const exam = await this.prisma.exam.findUnique({ where: { id } });
    if (!exam) throw new NotFoundException('Exam topilmadi');

    return this.prisma.exam.update({
      where: { id },
      data: { ...dto },
    });
  }

  async remove(id: number) {
    const exam = await this.prisma.exam.findUnique({ where: { id } });
    if (!exam) throw new NotFoundException('Exam topilmadi');

    return this.prisma.exam.delete({ where: { id } });
  }

  async findAll() {
    return this.prisma.exam.findMany({
      include: { sectionLesson: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const exam = await this.prisma.exam.findUnique({
      where: { id },
      include: { sectionLesson: true, studentAnswers: true },
    });
    if (!exam) throw new NotFoundException('Exam topilmadi');
    return exam;
  }
}