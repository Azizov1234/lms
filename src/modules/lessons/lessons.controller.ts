import {
  Body,
  Controller,
  Delete,
  Param,
  ParseIntPipe,
  Post,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
  BadRequestException,
  Patch,
  Get,
  Req,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
  ApiTags,
} from '@nestjs/swagger';
import { CreateLessonDto } from './dto/create-lesson.dto';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role';
import { UserRole } from '@prisma/client';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';
import { CloudinaryService } from 'src/core/cloudinary/cloudinary.service';
import { validateVideo } from 'src/common/functions/check.file';
import { LessonService } from './lessons.service';
import { UpdateLessonDto } from './dto/update-lesson.dto';

const multerOptions = {
  storage: memoryStorage(),
  limits: {
    fileSize: 500 * 1024 * 1024,
  },
};

@ApiBearerAuth()
@Controller('lesson')
export class LessonController {
  constructor(
    private readonly service: LessonService,
    private readonly cloudinaryService: CloudinaryService,
  ) { }

  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        about: { type: 'string' },
        sectionId: { type: 'number' },
        video: { type: 'string', format: 'binary' },
      },
      required: ['name', 'about', 'sectionId', 'video'],
    },
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'video', maxCount: 1 }], multerOptions),
  )
  @Post('create')
  async create(
    @Body() dto: CreateLessonDto,
    @UploadedFiles() files: { video?: Express.Multer.File[] },
  ) {
    if (!files.video?.[0]) {
      throw new BadRequestException('Video majburiy');
    }

    validateVideo(files.video[0]);

    dto.video = await this.cloudinaryService.uploadFile(files.video[0]);

    return this.service.create(dto);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Delete('delete/:id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Get('section/:sectionId')
  async findAllBySection(
    @Param('sectionId', ParseIntPipe) sectionId: number,
  ) {
    return this.service.findAllBySection(sectionId);
  }

  @Get(':id')
  @UseGuards(AuthGuard)
  async findOne(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request,
  ) {
    return this.service.findOne(
      id,
      req['user'].id,
      req['user'].role,
    );
  }

  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        name: { type: 'string' },
        about: { type: 'string' },
        video: { type: 'string', format: 'binary' },
      },
    },
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'video', maxCount: 1 }], multerOptions),
  )
  @Patch('update/:id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLessonDto,
    @UploadedFiles() files: { video?: Express.Multer.File[] },
  ) {
    if (files.video?.[0]) {
      validateVideo(files.video[0]);
      dto.video = await this.cloudinaryService.uploadFile(files.video[0])
    }

    return this.service.update(id, dto);
  }
}