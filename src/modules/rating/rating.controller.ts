import {
  Controller,
  Post,
  Delete,
  Get,
  Patch,
  Body,
  Param,
  Req,
  UseGuards,
  ParseIntPipe,
} from '@nestjs/common';
import { RatingService } from './rating.service';
import { CreateRatingDto } from './dto/create-rating.dto';
import { UpdateRatingDto } from './dto/update-rating.dto';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { UserRole } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { RoleGuard } from 'src/common/guards/role.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('rating')
export class RatingController {
  constructor(private readonly service: RatingService) { }

  @UseGuards(AuthGuard)
  @Post()
  async create(@Req() req, @Body() dto: CreateRatingDto) {
    const userId = req.user.id;
    return this.service.create(userId, dto);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN,UserRole.MENTOR)
  @Delete('delete/:id')
  async remove(@Param('id', ParseIntPipe) id: number) {
    return this.service.remove(id);
  }


  @Get()
  async findAll() {
    return this.service.findAll();
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN,UserRole.MENTOR)
  @Get('course/:courseId')
  async findByCourse(@Param('courseId', ParseIntPipe) courseId: number) {
    return this.service.findByCourse(courseId);
  }
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Get('user/:userId')
  async findByUser(@Param('userId', ParseIntPipe) userId: number) {
    return this.service.findByUser(userId);
  }

  @UseGuards(AuthGuard)
  @Patch('me/:id')
  async updateMyRating(
    @Req() req: Request,
    @Param('id', ParseIntPipe) id: number,
    @Body() dto: UpdateRatingDto,
  ) {
    const userId = req["user"].id;
    return this.service.update(userId, id, dto);
  }
}