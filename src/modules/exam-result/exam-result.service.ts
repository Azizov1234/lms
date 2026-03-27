import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateExamResultDto } from './dto/create-exam-result.dto';
import { UpdateExamResultDto } from './dto/update-exam-result.dto';

@Injectable()
export class ExamResultService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateExamResultDto) {
    return this.prisma.examResult.create({ data: dto });
  }

  async findAll() {
    return this.prisma.examResult.findMany({
      include: { user: true, sectionLesson: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const result = await this.prisma.examResult.findUnique({
      where: { id },
      include: { user: true, sectionLesson: true },
    });
    if (!result) throw new NotFoundException('Exam result topilmadi');
    return result;
  }

  async update(id: number, dto: UpdateExamResultDto) {
    const exists = await this.prisma.examResult.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Exam result topilmadi');

    return this.prisma.examResult.update({ where: { id }, data: dto });
  }

  async remove(id: number) {
    const exists = await this.prisma.examResult.findUnique({ where: { id } });
    if (!exists) throw new NotFoundException('Exam result topilmadi');

    return this.prisma.examResult.delete({ where: { id } });
  }
}