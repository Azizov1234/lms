import {
  Injectable,
  NotFoundException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { Status } from '@prisma/client';
import { CreateLessonsFileDto } from './dto/create-lessons-file.dto';
import { UpdateLessonsFileDto } from './dto/update-lessons-file.dto';

@Injectable()
export class LessonsFileService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateLessonsFileDto) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: dto.lessonId },
      include: {
        section: {
          include: {
            course: true,
          },
        },
      },
    });

    if (!lesson) {
      throw new NotFoundException('Lesson topilmadi');
    }

    if (lesson.section.course.status !== Status.active) {
      throw new ForbiddenException('Course aktiv emas');
    }

    return this.prisma.lessonFile.create({
      data: {
        file: dto.file,
        note: dto.note,
        lessonId: dto.lessonId,
      },
    });
  }
  async remove(id: number) {
    const file = await this.prisma.lessonFile.findUnique({
      where: { id },
    });

    if (!file) {
      throw new NotFoundException('Lesson file topilmadi');
    }

    return this.prisma.lessonFile.delete({
      where: { id },
    });
  }
  async update(id: number, dto: UpdateLessonsFileDto) {
    const lessonFile = await this.prisma.lessonFile.findUnique({ where: { id } });
    if (!lessonFile) throw new NotFoundException('LessonFile topilmadi');

    return this.prisma.lessonFile.update({
      where: { id },
      data: dto,
    });
  }
  async findAllByLesson(lessonId: number) {
    return this.prisma.lessonFile.findMany({ where: { lessonId } });
  }
  async findOne(id: number) {
    const lessonFile = await this.prisma.lessonFile.findUnique({ where: { id } });
    if (!lessonFile) throw new NotFoundException('LessonFile topilmadi');
    return lessonFile;
  }
}