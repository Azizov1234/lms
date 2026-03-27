import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { UpdateHomeWorkDto } from './dto/update-home-work.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateHomeworkDto } from './dto/create-home-work.dto';

@Injectable()
export class HomeworkService {
  constructor(private prisma: PrismaService) {}

  async create(dto: CreateHomeworkDto) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: dto.lessonId },
    });

    if (!lesson) throw new NotFoundException('Lesson topilmadi');

    // if (lesson.status !== 'active') throw new BadRequestException('Lesson aktiv emas');

    const exists = await this.prisma.homework.findUnique({
      where: { lessonId: dto.lessonId },
    });

    if (exists) {
      throw new ConflictException('Bu lesson uchun homework allaqachon mavjud');
    }

    return this.prisma.homework.create({
      data: {
        task: dto.task,
        file: dto.file,
        lessonId: dto.lessonId,
      },
    });
  }

  async remove(id: number) {
    const homework = await this.prisma.homework.findUnique({
      where: { id },
    });

    if (!homework) {
      throw new NotFoundException('Homework topilmadi');
    }

    if (homework.status === 'deleted') {
      throw new BadRequestException('Homework allaqachon o‘chirilgan');
    }

    return this.prisma.homework.update({
      where: { id },
      data: {
        status: 'deleted',
      },
    });
  }


  async findAll() {
    return this.prisma.homework.findMany({
      where: { status: 'active' },
      include: {
        lesson: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const homework = await this.prisma.homework.findUnique({
      where: { id },
      include: {
        lesson: true,
      },
    });

    if (!homework || homework.status !== 'active') {
      throw new NotFoundException('Homework topilmadi');
    }

    return homework;
  }

  async findByLesson(lessonId: number) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
    });

    if (!lesson) throw new NotFoundException('Lesson topilmadi');

    const homework = await this.prisma.homework.findUnique({
      where: { lessonId },
    });

    if (!homework || homework.status !== 'active') {
      throw new NotFoundException('Homework yo‘q');
    }

    return homework;
  }

  async update(id: number, dto: UpdateHomeWorkDto) {
    const homework = await this.prisma.homework.findUnique({
      where: { id },
    });

    if (!homework) throw new NotFoundException('Homework topilmadi');
    if (homework.status === 'deleted') {
      throw new BadRequestException('O‘chirilgan homework');
    }

    return this.prisma.homework.update({
      where: { id },
      data: {
        task: dto.task ?? homework.task,
        file: dto.file ?? homework.file,
      },
    });
  }
}