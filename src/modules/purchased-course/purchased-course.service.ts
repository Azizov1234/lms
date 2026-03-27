import {
  Injectable,
  ConflictException,
  NotFoundException,
  ForbiddenException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { PaidVia, Status } from '@prisma/client';
import { CreatePurchasedCourseDto } from './dto/create-purchased-course.dto';

@Injectable()
export class PurchasedCourseService {
  constructor(private prisma: PrismaService) { }
  async purchaseCourse(
    userId: number,
    dto: CreatePurchasedCourseDto,
  ) {
    const { courseId, paidVia, amount } = dto;

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User topilmadi');

    if (user.status === Status.deleted || user.status === Status.inActive) {
      throw new ForbiddenException('User aktiv emas');
    }

    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!course) throw new NotFoundException('Course topilmadi');

    if (course.status !== Status.active) {
      throw new BadRequestException('Course aktiv emas');
    }

    const exists = await this.prisma.purchasedCourse.findUnique({
      where: {
        courseId_userId: { courseId, userId },
      },
    });

    if (exists) {
      throw new ConflictException('Allaqachon sotib olingan');
    }

    return this.prisma.purchasedCourse.create({
      data: {
        userId,
        courseId,
        paidVia,
        amount,
      },
    });
  }
  async removeByStudent(userId: number, courseId: number) {
    const purchased = await this.prisma.purchasedCourse.findUnique({
      where: {
        courseId_userId: { courseId, userId },
      },
    });

    if (!purchased) {
      throw new NotFoundException('Purchased course topilmadi');
    }

    return this.prisma.purchasedCourse.delete({
      where: {
        courseId_userId: { courseId, userId },
      },
    });
  }
  async removeByAdmin(userId: number, courseId: number) {
    const purchased = await this.prisma.purchasedCourse.findUnique({
      where: {
        courseId_userId: { courseId, userId },
      },
    });

    if (!purchased) {
      throw new NotFoundException('Purchased course topilmadi');
    }

    return this.prisma.purchasedCourse.delete({
      where: {
        courseId_userId: { courseId, userId },
      },
    });
  }
  async findAll(page: number = 1, limit: number = 10) {
    const skip = (page - 1) * limit;

    const [data, total] = await Promise.all([
      this.prisma.purchasedCourse.findMany({
        skip,
        take: limit,
        include: {
          user: true,
          course: true,
        },
        orderBy: {
          purchasedAt: 'desc',
        },
      }),
      this.prisma.purchasedCourse.count(),
    ]);

    return {
      data,
      meta: {
        total,
        page,
        lastPage: Math.ceil(total / limit),
      },
    };
  }
  async findAllMe(userId: number) {
    return this.prisma.purchasedCourse.findMany({
      where: { userId },
      include: {
        course: true,
      },
      orderBy: {
        purchasedAt: 'desc',
      },
    });
  }
  async findByUserId(userId: number) {
    const data = await this.prisma.purchasedCourse.findMany({
      where: { userId },
      include: {
        course: true,
      },
      orderBy: {
        purchasedAt: 'desc',
      },
    });

    if (!data.length) {
      throw new NotFoundException('Bu userda purchased course yo‘q');
    }

    return data;
  }
}