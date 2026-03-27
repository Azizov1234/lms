import { Controller, Post, Patch, Delete, Get, Param, Query, Body, UseGuards, ParseIntPipe, Req } from '@nestjs/common';
import { MentorProfileService } from './mentor-profile.service';
import { CreateMentorProfileDto } from './dto/create-mentor-profile.dto';
import { UpdateMentorProfileDto } from './dto/update-mentor-profile.dto';
import { RoleGuard } from 'src/common/guards/role.guard';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { UserRole } from '@prisma/client';
import { Roles } from 'src/common/decorators/role';
import { ApiBearerAuth } from '@nestjs/swagger';

@ApiBearerAuth()
@Controller('mentor-profile')
export class MentorProfileController {
  constructor(private readonly mentorProfileService: MentorProfileService) { }
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Post('create/mentor/profile')
  async createMentorProfile(
    @Req() req:Request,
    @Body() payload: CreateMentorProfileDto
  ) {
    return this.mentorProfileService.createMentorProfile(req["user"].id, payload);
  }
  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN, UserRole.MENTOR)
  @Patch('update/:userId')
  async updateMentorProfile(
    @Param('userId') userId: string,
    @Body() payload: UpdateMentorProfileDto
  ) {
    return this.mentorProfileService.updateMentorProfile(Number(userId), payload);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN ,UserRole.MENTOR)
  @Patch('reset/:userId')
  async resetMentorProfile(@Param('userId') userId: string) {
    return this.mentorProfileService.resetMentorProfile(Number(userId));
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN )
  @Delete('delete/:userId')
  async deleteMentorById(@Param('userId') userId: string) {
    return this.mentorProfileService.deleteMentorById(Number(userId));
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN ,UserRole.MENTOR)
  @Get('all')
  async findAllUsers(
    @Query('role') roleQuery?: string,
    @Query('course') courseQuery?: string
  ) {
    return this.mentorProfileService.findAllUsers(roleQuery, courseQuery);
  }
   @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN ,UserRole.MENTOR)
  @Get('one/profile/:id')
  async getMentorProfileById(
   @Param("id", ParseIntPipe) id: number
  ) {
    return this.mentorProfileService.getMentorProfileById(id);
  }
  

}