// src/modules/homework-submission/homework-submission.controller.ts
import {
  Controller,
  Post,
  Body,
  UseGuards,
  Req,
  Delete,
  Param,
  Get,
  Patch,
  ParseIntPipe,
} from '@nestjs/common';
import { CreateHomeWorkSubmissionDto } from './dto/create-home-work-submission.dto';
import { UpdateStudentSubmissionDto, ReviewSubmissionDto } from '../home-work/dto/update-home-work.dto';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role';
import { UserRole } from '@prisma/client';
import { ApiBearerAuth, ApiBody } from '@nestjs/swagger';
import { HomeworkSubmissionService } from './home-work-submission.service';

@ApiBearerAuth()
@UseGuards(AuthGuard)
@Controller('homework-submission')
export class HomeworkSubmissionController {
  constructor(private readonly service: HomeworkSubmissionService) {}

  @Post('create')
  async create(@Body() dto: CreateHomeWorkSubmissionDto, @Req() req: any) {
    return this.service.create(req.user.id, dto);
  }

  @Patch('student/update/:id')
  async updateByStudent(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateStudentSubmissionDto,
    @Req() req: any,
  ) {
    return this.service.updateByStudent(id, req.user.id, dto);
  }

  @Patch('admin/review/:id')
  @UseGuards(RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @ApiBody({ type: ReviewSubmissionDto })
  async reviewByAdmin(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: ReviewSubmissionDto,
  ) {
    return this.service.reviewByAdmin(id, dto);
  }

  @Get(':id')
  async getById(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Get('homework/:homeworkId')
  async getByHomework(@Param('homeworkId', ParseIntPipe) homeworkId: number) {
    return this.service.findByHomework(homeworkId);
  }

  @Get('my')
  async getMySubmissions(@Req() req: any) {
    return this.service.findMy(req.user.id);
  }

  @Delete(':id')
  async remove(@Param('id', ParseIntPipe) id: number, @Req() req: any) {
    return this.service.remove(req.user.id, id);
  }
}