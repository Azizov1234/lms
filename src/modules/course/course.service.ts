import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { Status } from '@prisma/client';
import { UpdateCourseDto } from './dto/update-course.dto';

@Injectable()
export class CourseService {
  constructor(private readonly prisma: PrismaService) { }

  async createCourse(payload: CreateCourseDto) {
    const category = await this.prisma.courseCategory.findUnique({
      where: { id: payload.categoryId },
    });

    if (!category) {
      throw new NotFoundException('Category topilmadi');
    }

    const mentor = await this.prisma.user.findUnique({
      where: { id: payload.mentorId },
    });

    if (!mentor) {
      throw new NotFoundException('Mentor topilmadi');
    }

    try {
      const data = await this.prisma.course.create({
        data: {
          name: payload.name,
          about: payload.about,
          price: payload.price,
          banner: payload.banner,
          introVideo: payload.introVideo,
          level: payload.level,
          published: payload.published ?? false,
          categoryId: payload.categoryId,
          mentorId: payload.mentorId,
        },

      });
      return {
        success: true,
        message: "Course is successfuly created",
        data
      }
    } catch (error) {
      throw new BadRequestException('Course yaratishda xato');
    }

  }
  async deleteCourse(id: number) {
    const course = await this.prisma.course.findUnique({
      where: { id },
    });

    if (!course) {
      throw new NotFoundException('Course topilmadi');
    }

    return this.prisma.course.update({
      where: { id },
      data: {
        status: Status.deleted,
      },
    });
  }
  async updateCourse(id: number, payload: UpdateCourseDto) {
    const course = await this.prisma.course.findUnique({
      where: { id },
    });

    if (!course) {
      throw new NotFoundException('Course topilmadi');
    }

    if (payload.categoryId) {
      const category = await this.prisma.courseCategory.findUnique({
        where: { id: payload.categoryId },
      });
      if (!category) throw new NotFoundException('Category topilmadi');
    }

    if (payload.mentorId) {
      const mentor = await this.prisma.user.findUnique({
        where: { id: payload.mentorId },
      });
      if (!mentor) throw new NotFoundException('Mentor topilmadi');
    }

    const data = await this.prisma.course.update({
      where: { id },
      data: {
        ...payload,
      },
    });

    return {
      success: true,
      message: 'Course muvaffaqiyatli yangilandi',
      data,
    };
  }
  async getCoursesForAdminsPaginated(
    page: number = 1,
    limit: number = 10,
    status?: Status
  ) {
    const skip = (page - 1) * limit;

    const where: any = {};
    if (status) {
      where.status = status;
    }

    const [data, total] = await this.prisma.$transaction([
      this.prisma.course.findMany({
        where,
        skip,
        take: limit,
        include: {
          category: true,
          mentor: true,
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.course.count({ where }),
    ]);

    return {
      success: true,
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
  async searchCourses(
    query: string,
    page: number = 1,
    limit: number = 10,
    userId?: number
  ) {
    const skip = (page - 1) * limit;

    const where = {
      status: Status.active,
      published: true,
      OR: [
        {
          name: {
            contains: query,
            mode: 'insensitive' as const,
          },
        },
        {
          about: {
            contains: query,
            mode: 'insensitive' as const,
          },
        },
        {
          category: {
            name: {
              contains: query,
              mode: 'insensitive' as const,
            },
          },
        },
      ],
    };

    const [courses, total] = await this.prisma.$transaction([
      this.prisma.course.findMany({
        where,
        skip,
        take: limit,
        include: {
          category: true,
          mentor: true,
          ...(userId && {
            purchasedCourses: {
              where: { userId },
            },
          }),
        },
        orderBy: { createdAt: 'desc' },
      }),
      this.prisma.course.count({ where }),
    ]);

    const data = courses
      .map(course => {
        const purchased = userId
          ? course.purchasedCourses?.length > 0
          : false;

        return {
          ...course,
          purchased,
          show: course.published || purchased,
        };
      })
      .filter(c => c.show);

    return {
      success: true,
      data,
      meta: {
        total,
        page,
        limit,
        totalPages: Math.ceil(total / limit),
      },
    };
  }
  async findById(courseId: number, userId?: number) {
    const course = await this.prisma.course.findUnique({
      where: { id: courseId },
      include: {
        category: true,
        mentor: true,
        purchasedCourses: userId
          ? {
            where: { userId },
          }
          : false,
      },
    });

    if (!course || course.status !== 'active') {
      throw new NotFoundException('Course topilmadi');
    }

    let purchased = false;

    if (userId) {
      purchased = course.purchasedCourses.length > 0;
    }

    if (!course.published && !purchased) {
      throw new NotFoundException('Course topilmadi');
    }

    return {
      ...course,
      purchased,
    };
  }

}