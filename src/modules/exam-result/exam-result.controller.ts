// src/modules/exam-result/exam-result.controller.ts
import { Controller, Get, Post, Body, Param, Delete, Patch, UseGuards, ParseIntPipe } from '@nestjs/common';
import { CreateExamResultDto } from './dto/create-exam-result.dto';
import { UpdateExamResultDto } from './dto/update-exam-result.dto';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/role';
import { RoleGuard } from 'src/common/guards/role.guard';
import { UserRole } from '@prisma/client';
import { ApiBearerAuth, ApiTags } from '@nestjs/swagger';
import { ExamResultService } from './exam-result.service';

@ApiBearerAuth()
@UseGuards(AuthGuard, RoleGuard)
@Controller('exam-result')
export class ExamResultController {
  constructor(private readonly service: ExamResultService) {}

  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.MENTOR)
  @Post('create')
  async create(@Body() dto: CreateExamResultDto) {
    return this.service.create(dto);
  }

  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.MENTOR)
  @Get('all')
  async findAll() {
    return this.service.findAll();
  }

  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.MENTOR)
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.MENTOR)
  @Patch('update/:id')
  async update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateExamResultDto) {
    return this.service.update(id, dto);
  }

  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN, UserRole.MENTOR)
  @Delete('delete/:id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }
}