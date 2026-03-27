import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
} from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { Status } from '@prisma/client';
import { UpdateLessonDto } from './dto/update-lesson.dto';

@Injectable()
export class LessonService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateLessonDto) {
    const section = await this.prisma.sectionLesson.findUnique({
      where: { id: dto.sectionId },
    });
    if (!section) throw new NotFoundException('Section topilmadi');

    const course = await this.prisma.course.findUnique({
      where: { id: section.courseId },
    });
    if (!course) throw new NotFoundException('Course topilmadi');
    if (course.status !== 'active')
      throw new ForbiddenException('Course aktiv emas');

    const exists = await this.prisma.lesson.findFirst({
      where: {
        sectionId: dto.sectionId,
        name: {
          equals: dto.name,
          mode: 'insensitive',
        },
      },
    });

    if (exists) {
      throw new ConflictException('Bu nomli lesson mavjud');
    }

    return this.prisma.lesson.create({
      data: dto,
    });
  }
  async remove(id: number) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
    });
    if (!lesson) throw new NotFoundException('Lesson topilmadi');

    return this.prisma.lesson.delete({
      where: { id },
    });
  }
  async findAllBySection(sectionId: number) {
    const section = await this.prisma.sectionLesson.findUnique({
      where: { id: sectionId },
    });
    if (!section) throw new NotFoundException('Section topilmadi');

    return this.prisma.lesson.findMany({
      where: { sectionId },
      orderBy: { createdAt: 'asc' },
    });
  }

  async findOne(id: number, userId: number, role: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
    });

    if (!lesson) throw new NotFoundException('Lesson topilmadi');

    if (role === 'STUDENT') {
      await this.prisma.lessonView.upsert({
        where: {
          lessonId_userId: {
            lessonId: id,
            userId,
          },
        },
        update: {
          view: true,
        },
        create: {
          lessonId: id,
          userId,
          view: true,
        },
      });
    }

    return lesson;
  }

  async update(id: number, dto: UpdateLessonDto) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id },
    });
    if (!lesson) throw new NotFoundException('Lesson topilmadi');

    const section = await this.prisma.sectionLesson.findUnique({
      where: { id: lesson.sectionId },
    });
    if (!section) throw new NotFoundException('Section topilmadi');

    const course = await this.prisma.course.findUnique({
      where: { id: section.courseId },
    });
    if (!course) throw new NotFoundException('Course topilmadi');
    if (course.status !== Status.active)
      throw new ForbiddenException('Course aktiv emas');

    if (dto.name) {
      const exists = await this.prisma.lesson.findFirst({
        where: {
          sectionId: lesson.sectionId,
          name: {
            equals: dto.name,
            mode: 'insensitive',
          },
          NOT: { id },
        },
      });

      if (exists) {
        throw new ConflictException('Bu nomli lesson mavjud');
      }
    }

    return this.prisma.lesson.update({
      where: { id },
      data: {
        name: dto.name ?? lesson.name,
        about: dto.about ?? lesson.about,
        video: dto.video ?? lesson.video,
      },
    });
  }


}