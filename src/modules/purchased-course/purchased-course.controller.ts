import {
  Controller,
  Post,
  Delete,
  Get,
  Body,
  Param,
  Query,
  Req,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { PurchasedCourseService } from './purchased-course.service';
import { PaidVia, UserRole } from '@prisma/client';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { CreatePurchasedCourseDto } from './dto/create-purchased-course.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role';

@ApiBearerAuth()
@Controller('purchased-course')
export class PurchasedCourseController {
  constructor(private readonly service: PurchasedCourseService) { }

  @UseGuards(AuthGuard)
  @Post()
  async purchase(
    @Req() req: Request,
    @Body() payload: CreatePurchasedCourseDto) {
    const userId = req["user"].id;

    return this.service.purchaseCourse(
      userId,
      payload
    );
  }

  @Get()
  async findAll(
    @Query('page') page: string,
    @Query('limit') limit: string,
  ) {
    return this.service.findAll(+page || 1, +limit || 10);
  }

  @UseGuards(AuthGuard)
  @Get('me')
  async findAllMe(@Req() req) {
    const userId = req.user.id;
    return this.service.findAllMe(userId);
  }

  @Get('user/:userId')
  async findByUser(
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.service.findByUserId(userId);
  }

  @UseGuards(AuthGuard)
  @Delete('me/:courseId')
  async deleteMy(
    @Req() req,
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    const userId = req.user.id;
    return this.service.removeByStudent(userId, courseId);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Delete('admin/:userId/:courseId')
  async deleteByAdmin(
    @Param('userId', ParseIntPipe) userId: number,
    @Param('courseId', ParseIntPipe) courseId: number,
  ) {
    return this.service.removeByAdmin(userId, courseId);
  }
}