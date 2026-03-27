import { Controller, Post, Delete, Body, Param, ParseIntPipe, Get, Query, Patch, UseGuards, Req } from '@nestjs/common';
import { CreateSectionLessonDto } from './dto/create-section-lesson.dto';
import { UpdateSectionLessonDto } from './dto/update-section-lesson.dto';
import { SectionLessonService } from './section-lessons.service';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/role';
import { UserRole } from '@prisma/client';
import { RoleGuard } from 'src/common/guards/role.guard';
import { ApiBearerAuth } from '@nestjs/swagger';
@ApiBearerAuth()
@Controller('section-lesson')
export class SectionLessonController {
  constructor(private readonly service: SectionLessonService) { }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Post()
  async create(@Body() dto: CreateSectionLessonDto) {
    return this.service.create(dto);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Patch(':id')
  async update(
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateSectionLessonDto
  ) {
    return this.service.update(id, dto);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Delete('delete:id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }

  @Get('course/:courseId')
  async findAllByCourse(
    @Param('courseId', ParseIntPipe) courseId: number,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    return this.service.findAllByCourse(
      Number(courseId),
      Number(page),
      Number(limit)
    );
  }

  @Get('one/section/lessons/:id')
  @UseGuards(AuthGuard)
  async findBySection(
    @Param('id', ParseIntPipe) id: number,
    @Req() req: Request,
  ) {
    return this.service.findBySection(
      id,
      req['user'].id,
      req['user'].role,
    );
  }

  @Get('search')
  async search(
    @Query('name') name?: string,
    @Query('page') page = 1,
    @Query('limit') limit = 10,
  ) {
    if (!name) return { data: [], meta: { total: 0, page: 1, lastPage: 1 } };
    return this.service.searchByName(
      name,
      Number(page),
      Number(limit)
    );
  }
}