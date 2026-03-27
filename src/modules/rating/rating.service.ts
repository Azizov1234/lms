import {
  Injectable,
  NotFoundException,
  ConflictException,
  ForbiddenException,
} from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';

@Injectable()
export class RatingService {
  constructor(private prisma: PrismaService) { }

  async create(userId: number, dto: CreateRatingDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User topilmadi');
    if (user.status !== 'active') throw new ForbiddenException('User aktiv emas');

    const course = await this.prisma.course.findUnique({ where: { id: dto.courseId } });
    if (!course) throw new NotFoundException('Course topilmadi');
    if (course.status !== 'active') throw new ForbiddenException('Course aktiv emas');

    const exists = await this.prisma.rating.findUnique({
      where: { courseId_userId: { courseId: dto.courseId, userId } },
    });
    if (exists) throw new ConflictException('Siz allaqachon baho berdingiz');

    return this.prisma.rating.create({
      data: {
        userId,
        courseId: dto.courseId,
        rate: dto.rate,
        comment: dto.comment,
      },
      include: { user: true, course: true },
    });
  }

  async remove(id: number) {
    const rating = await this.prisma.rating.findUnique({ where: { id } });
    if (!rating) throw new NotFoundException('Rating topilmadi');

    return this.prisma.rating.delete({ where: { id } });
  }

  async findAll() {
    return this.prisma.rating.findMany({
      include: { user: true, course: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByCourse(courseId: number) {
    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!course) throw new NotFoundException('Course topilmadi');

    return this.prisma.rating.findMany({
      where: { courseId },
      include: { user: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findByUser(userId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User topilmadi');

    return this.prisma.rating.findMany({
      where: { userId },
      include: { course: true },
      orderBy: { createdAt: 'desc' },
    });
  }
  async update(userId: number, ratingId: number, dto: UpdateRatingDto) {
    const rating = await this.prisma.rating.findUnique({ where: { id: ratingId } });
    if (!rating) throw new NotFoundException('Rating topilmadi');

    if (rating.userId !== userId) throw new ForbiddenException('Siz faqat o‘z ratingingizni o‘zgartirishingiz mumkin');

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User topilmadi');
    if (user.status !== 'active') throw new ForbiddenException('User aktiv emas');

    const course = await this.prisma.course.findUnique({ where: { id: rating.courseId } });
    if (!course) throw new NotFoundException('Course topilmadi');
    if (course.status !== 'active') throw new ForbiddenException('Course aktiv emas');

    return this.prisma.rating.update({
      where: { id: ratingId },
      data: {
        rate: dto.rate ?? rating.rate,
        comment: dto.comment ?? rating.comment,
      },
      include: { user: true, course: true },
    });
  }
}