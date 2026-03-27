import { Controller, Get, Post, Delete, Param, Body, UseGuards, Req, ParseIntPipe, Patch } from '@nestjs/common';
import { StudentExamQuestionService } from './student-exam-question.service';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { Roles } from 'src/common/decorators/role';
import { RoleGuard } from 'src/common/guards/role.guard';
import { UserRole } from '@prisma/client';
import { CreateStudentExamQuestionDto } from './dto/create-student-exam-question.dto';
import { ApiBearerAuth } from '@nestjs/swagger';
import { UpdateStudentSubmissionDto } from '../home-work/dto/update-home-work.dto';
import { ReviewStudentExamQuestionDto } from './dto/update-student-exam-question.dto';

@ApiBearerAuth()
@Controller('student-exam-question')
export class StudentExamQuestionController {
  constructor(private service: StudentExamQuestionService) { }

  @UseGuards(AuthGuard)
  @Post('create')
  async create(@Req() req, @Body() dto: CreateStudentExamQuestionDto) {
    const userId = req.user.id;
    return this.service.create(userId, dto);
  }

  @UseGuards(AuthGuard)
  @Delete('delete/:id')
  async remove(@Req() req, @Param('id', ParseIntPipe) id: number) {
    const userId = req.user.id;
    return this.service.remove(userId, id);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Get('all')
  async findAll() {
    return this.service.findAll();
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Get(':id')
  async findOne(@Param('id', ParseIntPipe) id: number) {
    return this.service.findOne(id);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Patch('review/:id')
  async reviewByAdmin(
    @Param('id', ParseIntPipe) id: number,
    @Body('isCorrect') isCorrect: ReviewStudentExamQuestionDto,
    @Req() req: Request,
  ) {
    const role: UserRole = req["user"].role;
    return this.service.reviewByAdmin(id, isCorrect, role);
  }
}