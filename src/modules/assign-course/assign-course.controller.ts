import {
  Controller,
  Post,
  Delete,
  Get,
  Param,
  Body,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';

import { UserRole } from '@prisma/client';
import { AssignedCourseService } from './assign-course.service';
import { ApiBearerAuth } from '@nestjs/swagger';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/role';
import { RoleGuard } from 'src/common/guards/role.guard';
@ApiBearerAuth()
@Controller('assigned-course')
export class AssignedCourseController {
  constructor(private readonly service: AssignedCourseService) { }


  @UseGuards(AuthGuard)
  @Post('assign/:courseId')

  async assign(@Param("courseId", ParseIntPipe) courseId: number, @Req() req: Request
  ) {
    return this.service.assignCourse(req["user"].id, courseId);
  }


  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Get()
  async getAll() {
    return this.service.getAll();
  }

  @UseGuards(AuthGuard)
  @Get('user')
  async getByUser(
    @Req() req:Request,
  ) {
    return this.service.getByUser(req["user"].id);
  }


  @UseGuards(AuthGuard)
  @Delete('student/:courseId')
  async deleteByStudent(
    @Param('courseId', ParseIntPipe) courseId: number,
 @Req() req: Request
  ) {
    return this.service.removeByStudent(req["user"].id,courseId)
  }
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Delete('admin/:userId/:courseId')
  async deleteByAdmin(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('courseId', ParseIntPipe) courseId: number,
    @Req() req: Request
  ) {
    return this.service.removeByAdmin(req["user"].role, userId, courseId);
  }
}