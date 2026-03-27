import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { Status } from '@prisma/client';

@Injectable()
export class LessonsViewService {
  constructor(private prisma: PrismaService) {}

  async findAll() {
    return this.prisma.lessonView.findMany({
      include: {
        user: true,
        lesson: true,
      },
      orderBy: { id: 'desc' },
    });
  }

  async findByUserId(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user || user.status === Status.deleted) {
      throw new NotFoundException('User topilmadi yoki o‘chirilgan');
    }

    const data = await this.prisma.lessonView.findMany({
      where: { userId },
      include: {
        lesson: true,
      },
      orderBy: { id: 'desc' },
    });

    if (!data.length) {
      throw new NotFoundException('Bu userda view yo‘q');
    }

    return data;
  }

  async findMe(userId: number) {
    return this.prisma.lessonView.findMany({
      where: { userId },
      include: {
        lesson: true,
      },
      orderBy: { id: 'desc' },
    });
  }
}