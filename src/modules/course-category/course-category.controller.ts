// course-category.controller.ts
import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Put, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiQuery, ApiBearerAuth } from '@nestjs/swagger';
import { CourseCategoryService } from './course-category.service';
import { CreateCourseCategoryDto } from './dto/create-course-category.dto';
import { Roles } from 'src/common/decorators/role';
import { UserRole } from '@prisma/client';
import { RoleGuard } from 'src/common/guards/role.guard';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';

@ApiBearerAuth()
@Controller('course-category')
export class CourseCategoryController {
  constructor(private readonly service: CourseCategoryService) { }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Post("create/category")
  createCategory(@Body() payload: CreateCourseCategoryDto) {
    return this.service.createCategory(payload);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Delete('delete/category/:id')
  deleteCategory(@Param('id', ParseIntPipe) id: number) {
    return this.service.deleteCategory(id);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR, UserRole.STUDENT, UserRole.ASSISTANT)
  @Get('courses')
  @ApiQuery({ name: 'name', required: false, description: 'Kurs nomi boyicha qidirish' })
  @ApiQuery({ name: 'status', required: false, description: 'Category status boyicha filter', enum: ['active', 'inActive', 'deleted'] })
  findAllCourses(
    @Query('name') name?: string,
    @Query('status') status?: string,
  ) {
    return this.service.findAllCourses({ name, status });
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @UseGuards(AuthGuard)
  @Get('find/:id')

  findById(@Param('id', ParseIntPipe) id: number) {
    return this.service.findById(id);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Put('update/:id')

  updateCategory(
    @Param('id', ParseIntPipe) id: number,
    @Body() payload: Partial<CreateCourseCategoryDto>
  ) {
    return this.service.updateCategory(id, payload);
  }
}