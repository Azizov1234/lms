import { Injectable, ForbiddenException, ConflictException, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { UserRole, Status } from '@prisma/client';

@Injectable()
export class AssignedCourseService {
  constructor(private prisma: PrismaService) { }

  async assignCourse(userId: number, courseId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new BadRequestException('Foydalanuvchi topilmadi');
    if (user.status === Status.deleted || user.status === Status.inActive) {
      throw new ForbiddenException('Foydalanuvchi aktiv emas, kurs tayinlanmaydi');
    }

    const exists = await this.prisma.assignedCourse.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (exists) throw new ConflictException('Foydalanuvchi allaqachon tayinlangan');

    return this.prisma.assignedCourse.create({
      data: { userId, courseId },
    });
  }

  async getAll() {
    return this.prisma.assignedCourse.findMany({
      include: { user: true, course: true },
    });
  }

  async getByUser(userId: number) {
    return this.prisma.assignedCourse.findMany({
      where: { userId },
      include: { course: true },
    });
  }

  async removeByStudent(userId: number, courseId: number) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User topilmadi');

    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!course) throw new NotFoundException('Course topilmadi');

    const assigned = await this.prisma.assignedCourse.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (!assigned) throw new NotFoundException('Assigned course topilmadi');

    return this.prisma.assignedCourse.delete({
      where: { userId_courseId: { userId, courseId } },
    });
  }


  async removeByAdmin(role: UserRole, userId: number, courseId: number) {
    if (role !== UserRole.ADMIN && role !== UserRole.SUPERADMIN) {
      throw new ForbiddenException('Sizda ruxsat yo‘q');
    }

    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException('User topilmadi');

    const course = await this.prisma.course.findUnique({ where: { id: courseId } });
    if (!course) throw new NotFoundException('Course topilmadi');

    const assigned = await this.prisma.assignedCourse.findUnique({
      where: { userId_courseId: { userId, courseId } },
    });
    if (!assigned) throw new NotFoundException('Assigned course topilmadi');

    return this.prisma.assignedCourse.delete({
      where: { userId_courseId: { userId, courseId } },
    });
  }
  
}