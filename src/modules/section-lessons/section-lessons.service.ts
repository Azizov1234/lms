import { Injectable, NotFoundException, ForbiddenException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateSectionLessonDto } from './dto/create-section-lesson.dto';
import { UpdateSectionLessonDto } from './dto/update-section-lesson.dto';

@Injectable()
export class SectionLessonService {
  constructor(private prisma: PrismaService) { }

  async create(dto: CreateSectionLessonDto) {
    const course = await this.prisma.course.findUnique({ where: { id: dto.courseId } });
    if (!course) throw new NotFoundException('Course topilmadi');
    if (course.status !== 'active') throw new ForbiddenException('Course aktiv emas');

    return this.prisma.sectionLesson.create({
      data: { name: dto.name, courseId: dto.courseId },
    });
  }

  async update(id: number, dto: UpdateSectionLessonDto) {
    const section = await this.prisma.sectionLesson.findUnique({ where: { id } });
    if (!section) throw new NotFoundException('Section topilmadi');

    return this.prisma.sectionLesson.update({
      where: { id },
      data: { name: dto.name ?? section.name },
    });
  }

  async remove(id: number) {
    const section = await this.prisma.sectionLesson.findUnique({ where: { id } });
    if (!section) throw new NotFoundException('Section topilmadi');

    return this.prisma.sectionLesson.delete({ where: { id } });
  }



  async findBySection(id: number, userId: number, role: string) {
    const section = await this.prisma.sectionLesson.findUnique({
      where: { id },
      include: {
        lessons: true,
      },
    });

    if (!section) throw new NotFoundException('Section topilmadi');

    if (role === 'STUDENT') {
      const sections = await this.prisma.sectionLesson.findMany({
        where: { courseId: section.courseId },
        orderBy: { createdAt: 'asc' },
      });

      const currentIndex = sections.findIndex(s => s.id === id);

      const previousSections = sections.slice(0, currentIndex);

      const previousLessons = await this.prisma.lesson.findMany({
        where: {
          sectionId: {
            in: previousSections.map(s => s.id),
          },
        },
        select: { id: true },
      });

      if (previousLessons.length > 0) {
        const views = await this.prisma.lessonView.findMany({
          where: {
            userId,
            lessonId: {
              in: previousLessons.map(l => l.id),
            },
            view: true,
          },
        });

        if (views.length !== previousLessons.length) {
          throw new ForbiddenException(
            'Oldingi bo‘limlarni tugatmasdan keyingisiga o‘ta olmaysiz',
          );
        }
      }
    }

    return section;
  }

  async findAllByCourse(courseId: number, page: number = 1, limit: number = 10) {
    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!course) throw new NotFoundException('Course topilmadi');

    const skip = (page - 1) * limit;

    const data = await this.prisma.sectionLesson.findMany({
      where: { courseId },
      include: { lessons: true, exams: true },
      orderBy: { createdAt: 'asc' },
      skip,
      take: limit,
    });

    const total = await this.prisma.sectionLesson.count({ where: { courseId } });

    return {
      data,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
      },
    };
  }

  async searchByName(name: string, page: number = 1, limit: number = 10) {
    if (!name) return { data: [], meta: { total: 0, page: 1, lastPage: 1 } };

    const skip = (page - 1) * limit;

    const data = await this.prisma.sectionLesson.findMany({
      where: { name: { contains: name, mode: 'insensitive' } },
      include: { lessons: true, exams: true },
      orderBy: { createdAt: 'asc' },
      skip,
      take: limit,
    });

    const total = await this.prisma.sectionLesson.count({
      where: { name: { contains: name, mode: 'insensitive' } },
    });

    return {
      data,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
      },
    };
  }
}