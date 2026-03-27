import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query, Req, UploadedFiles, UseGuards, UseInterceptors } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBody, ApiConsumes, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { CourseService } from './course.service';
import { CreateCourseDto } from './dto/create-course.dto';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role';
import { Status, UserRole } from '@prisma/client';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { CloudinaryService } from 'src/core/cloudinary/cloudinary.service';
import { UpdateCourseDto } from './dto/update-course.dto';
import { validateImage, validateVideo } from 'src/common/functions/check.file';

const multerOptions = {
  storage: memoryStorage(),
  limits: {
    fileSize: 500 * 1024 * 1024, // 500MB
  },
};

@ApiBearerAuth()
@Controller('course')
export class CourseController {
  constructor(
    private readonly service: CourseService,
    private readonly cloudinaryService: CloudinaryService
  ) {}

  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        about: { type: 'string' },
        price: { type: 'number' },
        banner: { type: 'string', format: 'binary' },
        introVideo: { type: 'string', format: 'binary' },
        level: { type: 'string', enum: ['BEGINNER', 'PRE_INTERMEDIATE', 'INTERMEDIATE', 'UPPER_INTERMEDIATE', 'ADVANCED'] },
        categoryId: { type: 'number' },
        mentorId: { type: 'number' },
      },
    },
  })
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'banner', maxCount: 1 },
        { name: 'introVideo', maxCount: 1 },
      ],
      multerOptions  
    )
  )
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Post('create/course')
  async createCourse(
    @Body() payload: CreateCourseDto,
    @UploadedFiles() files: {
      banner?: Express.Multer.File[];
      introVideo?: Express.Multer.File[];
    },
  ) {
    if (files.banner?.[0]) {
      validateImage(files.banner[0]);
      payload.banner = await this.cloudinaryService.uploadFile(files.banner[0]);
    }
    if (files.introVideo?.[0]) {
      validateVideo(files.introVideo[0]);
      payload.introVideo = await this.cloudinaryService.uploadFile(files.introVideo[0]);
    }
    return this.service.createCourse(payload);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Delete('delete/course/:id')
  deleteCourse(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteCourse(id);
  }

  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        about: { type: 'string' },
        price: { type: 'number' },
        banner: { type: 'string', format: 'binary' },
        introVideo: { type: 'string', format: 'binary' },
        level: { type: 'string', enum: ['BEGINNER', 'PRE_INTERMEDIATE', 'INTERMEDIATE', 'UPPER_INTERMEDIATE', 'ADVANCED'] },
        categoryId: { type: 'number' },
        mentorId: { type: 'number' },
        published: { type: 'boolean' },
      },
    },
  })
  @UseInterceptors(
    FileFieldsInterceptor(
      [
        { name: 'banner', maxCount: 1 },
        { name: 'introVideo', maxCount: 1 },
      ],
      multerOptions  // ← memoryStorage + 500MB limit
    )
  )
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Patch('update/course/:id')
  async updateCourse(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: UpdateCourseDto,
    @UploadedFiles() files: {
      banner?: Express.Multer.File[];
      introVideo?: Express.Multer.File[];
    },
  ) {
    if (files.banner?.[0]) {
      validateImage(files.banner[0]);
      payload.banner = await this.cloudinaryService.uploadFile(files.banner[0]);
    }
    if (files.introVideo?.[0]) {
      validateVideo(files.introVideo[0]);
      payload.introVideo = await this.cloudinaryService.uploadFile(files.introVideo[0]);
    }
    return this.service.updateCourse(id, payload);
  }

  @Get('admin/courses')
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @ApiQuery({ name: 'status', enum: Status })
  getAdminCourses(
    @Query('page') page?: string,
    @Query('limit') limit?: string,
    @Query('status') status?: string,
  ) {
    return this.service.getCoursesForAdminsPaginated(
      Number(page) || 1,
      Number(limit) || 10,
      status as Status,
    );
  }

  @Get('search')
  search(
    @Query('q') q: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.service.searchCourses(q, Number(page), Number(limit));
  }

  @Get('one/:id')
  findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request,
  ) {
    return this.service.findById(id, req['user']?.id);
  }
}