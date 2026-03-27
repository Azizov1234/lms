import {
  Injectable,
  NotFoundException,
  ForbiddenException,
  ConflictException,
  BadRequestException,
} from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateHomeWorkSubmissionDto } from './dto/create-home-work-submission.dto';
import { UserRole } from '@prisma/client';
import { UpdateHomeWorkSubmissionDto } from './dto/update-home-work-submission.dto';
import { ReviewSubmissionDto, UpdateStudentSubmissionDto } from '../home-work/dto/update-home-work.dto';

@Injectable()
export class HomeworkSubmissionService {
  constructor(private prisma: PrismaService) {}

  async create(userId: number, dto: CreateHomeWorkSubmissionDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });
    if (!user) throw new NotFoundException('User topilmadi');
    if (user.status !== 'active') {
      throw new ForbiddenException('User aktiv emas');
    }

    const homework = await this.prisma.homework.findUnique({
      where: { id: dto.homeworkId },
    });
    if (!homework) throw new NotFoundException('Homework topilmadi');
    if (homework.status !== 'active') {
      throw new ForbiddenException('Homework aktiv emas');
    }

    const exists = await this.prisma.homeworkSubmission.findFirst({
      where: {
        homeworkId: dto.homeworkId,
        userId,
      },
    });

    if (exists) {
      throw new ConflictException('Siz allaqachon topshirgansiz');
    }

    return this.prisma.homeworkSubmission.create({
      data: {
        userId,
        homeworkId: dto.homeworkId,
        text: dto.text,
        file: dto.file,
      },
    });
  }

  async remove(userId: number, id: number) {
    const submission = await this.prisma.homeworkSubmission.findUnique({
      where: { id },
    });

    if (!submission) {
      throw new NotFoundException('Submission topilmadi');
    }

    if (submission.userId !== userId) {
      throw new ForbiddenException('Bu sizga tegishli emas');
    }

    return this.prisma.homeworkSubmission.delete({
      where: { id },
    });
  }

   async findAll() {
    return this.prisma.homeworkSubmission.findMany({
      include: {
        user: true,
        homework: true,
      },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: number) {
    const submission = await this.prisma.homeworkSubmission.findUnique({
      where: { id },
      include: { user: true, homework: true },
    });

    if (!submission) {
      throw new NotFoundException('Submission topilmadi');
    }

    return submission;
  }

  async findByHomework(homeworkId: number) {
    const homework = await this.prisma.homework.findUnique({
      where: { id: homeworkId },
    });

    if (!homework) {
      throw new NotFoundException('Homework topilmadi');
    }

    return this.prisma.homeworkSubmission.findMany({
      where: { homeworkId },
      include: { user: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  async findMy(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) throw new NotFoundException('User topilmadi');

    return this.prisma.homeworkSubmission.findMany({
      where: { userId },
      include: { homework: true },
      orderBy: { createdAt: 'desc' },
    });
  }

 async updateByStudent(id: number, userId: number, dto: UpdateStudentSubmissionDto) {
    const submission = await this.prisma.homeworkSubmission.findUnique({
      where: { id },
    });
    if (!submission) throw new NotFoundException('Homework submission topilmadi');
    if (submission.userId !== userId) throw new ForbiddenException('Siz bu javobni tahrirlay olmaysiz');

    return this.prisma.homeworkSubmission.update({
      where: { id },
      data: {
        text: dto.text ?? submission.text,
      },
    });
  }

  async reviewByAdmin(id: number, dto: ReviewSubmissionDto) {
    const submission = await this.prisma.homeworkSubmission.findUnique({
      where: { id },
    });
    if (!submission) throw new NotFoundException('Homework submission topilmadi');

    return this.prisma.homeworkSubmission.update({
      where: { id },
      data: {
        status: dto.status,
        reason: dto.reason,
      },
    });
  }

}