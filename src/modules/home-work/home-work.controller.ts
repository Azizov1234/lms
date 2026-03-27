import {
  Controller,
  Post,
  Body,
  Delete,
  Param,
  ParseIntPipe,
  UseGuards,
  UseInterceptors,
  UploadedFiles,
  BadRequestException,
  Patch,
  Get,
} from '@nestjs/common';
import { HomeworkService } from './home-work.service';
import { CreateHomeworkDto } from './dto/create-home-work.dto';
import { CloudinaryService } from 'src/core/cloudinary/cloudinary.service';

import {
  ApiBearerAuth,
  ApiBody,
  ApiConsumes,
} from '@nestjs/swagger';

import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role';
import { UserRole } from '@prisma/client';

import { FileFieldsInterceptor } from '@nestjs/platform-express';
import { memoryStorage } from 'multer';

import { validateFile } from 'src/common/functions/check.file';
import { UpdateHomeWorkDto } from './dto/update-home-work.dto';


const multerOptions = {
  storage: memoryStorage(),
  limits: {
    fileSize: 100 * 1024 * 1024, // 100MB
  },
};

@ApiBearerAuth()
@Controller('homework')
export class HomeworkController {
  constructor(
    private readonly service: HomeworkService,
    private readonly cloudinaryService: CloudinaryService,
  ) {}

  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        task: { type: 'string' },
        lessonId: { type: 'number' },
        file: { type: 'string', format: 'binary' },
      },
      required: ['task', 'lessonId'],
    },
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'file', maxCount: 1 }], multerOptions),
  )
  @Post('create')
  async create(
    @Body() dto: CreateHomeworkDto,
    @UploadedFiles() files: { file?: Express.Multer.File[] },
  ) {
    if (files.file?.[0]) {
      validateFile(files.file[0]); 
      dto.file = await this.cloudinaryService.uploadFile(files.file[0]);
    }

    return this.service.create(dto);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Delete('delete/:id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }


  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Get()
  findAll() {
    return this.service.findAll();
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Get('lesson/:lessonId')
  findByLesson(@Param('lessonId', ParseIntPipe) lessonId: number) {
    return this.service.findByLesson(lessonId);
  }

  @ApiConsumes('multipart/form-data')
  @ApiBody({
    schema: {
      type: 'object',
      properties: {
        task: { type: 'string' },
        file: { type: 'string', format: 'binary' },
      },
    },
  })
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @UseInterceptors(
    FileFieldsInterceptor([{ name: 'file', maxCount: 1 }], multerOptions),
  )
  @Patch('update/:id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateHomeWorkDto,
    @UploadedFiles() files: { file?: Express.Multer.File[] },
  ) {
    if (files.file?.[0]) {
      validateFile(files.file[0]);
      dto.file = await this.cloudinaryService.uploadFile(files.file[0]);
    }

    return this.service.update(id, dto);
  }
}