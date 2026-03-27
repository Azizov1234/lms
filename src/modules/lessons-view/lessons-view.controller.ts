import {
  Controller,
  Get,
  Param,
  ParseIntPipe,
  Req,
  UseGuards,
} from '@nestjs/common';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role';
import { UserRole } from '@prisma/client';
import { LessonsViewService } from './lessons-view.service';

@Controller('lesson-view')
export class LessonsViewController {
  constructor(private readonly service: LessonsViewService) {}

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Get('all')
  async findAll() {
    return this.service.findAll();
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Get('user/:userId')
  async findByUserId(
    @Param('userId', ParseIntPipe) userId: number,
  ) {
    return this.service.findByUserId(userId);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.STUDENT)
  @Get('me')
  async findMe(@Req() req: Request) {
    return this.service.findMe(req['user'].id);
  }
}