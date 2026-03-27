// course-category.service.ts
import { BadRequestException, ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCourseCategoryDto } from './dto/create-course-category.dto';
import { Status } from '@prisma/client';

@Injectable()
export class CourseCategoryService {
  constructor(private readonly prisma: PrismaService) { }

  async createCategory(payload: CreateCourseCategoryDto) {
    const existName = await this.prisma.courseCategory.findFirst({
      where: {
        name: payload.name,
        status: "active"
      }
    })
    if (existName) throw new ConflictException("Course category is already existed")
    return this.prisma.courseCategory.create({
      data: {
        name: payload.name,
      },
    });
  }
  async deleteCategory(id: number) {
    const category = await this.prisma.courseCategory.findUnique({
      where: { id },
      include: { courses: true },
    });

    if (!category) {
      throw new NotFoundException('Course category not found');
    }

    if (category.courses.length > 0) {
      throw new Error('Cannot delete category with courses. Delete courses first.');
    }

    return this.prisma.courseCategory.update({
      where: { id },
      data: {
        status: "deleted"
      }
    });
  }
  async findAllCourses(filters: { name?: string; status?: string }) {
    const where: any = {};

    if (filters.name) {
      where.name = { contains: filters.name, mode: 'insensitive' };
    }

    if (filters.status) {
      const statusValues = Object.values(Status);
      if (!statusValues.includes(filters.status as Status)) {
        throw new BadRequestException(`Status faqat ${statusValues.join(', ')} bo'lishi mumkin`);
      }
      where.status = filters.status;
    }

    return this.prisma.courseCategory.findMany({
      where
    });
  }
  async findById(id: number) {
    const category = await this.prisma.courseCategory.findUnique({
      where: { id },
      include: { courses: true },
    });

    if (!category) throw new NotFoundException('Category topilmadi');
    return category;
  }
  async updateCategory(id: number, payload: Partial<CreateCourseCategoryDto>) {
    const category = await this.prisma.courseCategory.findUnique({ where: { id } });
    if (!category) throw new NotFoundException('Category topilmadi');

    try {
      return await this.prisma.courseCategory.update({
        where: { id },
        data: payload,
      });
    } catch (error) {
      throw new BadRequestException('Category update qilinishida xato yuz berdi');
    }
  }

}