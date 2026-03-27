import {
  Controller,
  Post,
  Delete,
  Body,
  Param,
  ParseIntPipe,
  UploadedFiles,
  UseGuards,
  UseInterceptors,
  BadRequestException,
  Patch,
  Get,
} from '@nestjs/common';
import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
} from '@nestjs/swagger';
import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';


import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role';
import { UserRole } from '@prisma/client';

import { CloudinaryService } from 'src/core/cloudinary/cloudinary.service';
import { validateFile } from 'src/common/functions/check.file';
import { LessonsFileService } from './lessons-file.service';
import { CreateLessonsFileDto } from './dto/create-lessons-file.dto';
import { UpdateLessonsFileDto } from './dto/update-lessons-file.dto';

const multerOptions = {
  storage: memoryStorage(),
  limits: {
    fileSize: 50 * 1024 * 1024,
  },
};

@ApiBearerAuth()
@Controller('lesson-file')
export class LessonsFileController {
  constructor(
    private readonly service: LessonsFileService,
    private readonly cloudinaryService: CloudinaryService,
  ) { }

  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        lessonId: {
          type: 'number',
          example: 1,
        },
        note: {
          type: 'string',
          example: 'Bu faylga izoh',
        },
        file: {
          type: 'string',
          format: 'binary',
        },
      },
      required: ['lessonId', 'file'],
    },
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'file', maxCount: 1 }], multerOptions),
  )
  @Post('create')
  async create(
    @Body() dto: CreateLessonsFileDto,
    @UploadedFiles() files: { file?: Express.Multer.File[] },
  ) {
    const file = files?.file?.[0];

    if (!file) {
      throw new BadRequestException('File majburiy');
    }

    validateFile(file);

    const fileUrl = await this.cloudinaryService.uploadFile(file);

    dto.file = fileUrl;

    return this.service.create(dto);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Delete('delete/:id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }



  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        note: { type: 'string' },
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @UseInterceptors(FileFieldsInterceptor([{ name: 'file', maxCount: 1 }], multerOptions))
  @Patch('update/:id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateLessonsFileDto,
    @UploadedFiles() files: { file?: Express.Multer.File[] },
  ) {
    if (files.file?.[0]) {
      validateFile(files.file[0]);
      dto.file = await this.cloudinaryService.uploadFile(files.file[0]);
    }
    return this.service.update(id, dto);
  }

  @Get('lesson/:lessonId')
  async findAllByLesson(@Param('lessonId', ParseIntPipe) lessonId: number) {
    return this.service.findAllByLesson(lessonId);
  }

  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

}