import { Injectable, ForbiddenException, NotFoundException } from '@nestjs/common';
import { PrismaService } from 'src/core/database/prisma.service';
import { CreateMentorProfileDto } from './dto/create-mentor-profile.dto';
import { UserRole } from '@prisma/client';
import { UpdateUserDto } from '../users/dto/update-user.dto';
import { UpdateMentorProfileDto } from './dto/update-mentor-profile.dto';

@Injectable()
export class MentorProfileService {
  constructor(private readonly prisma: PrismaService) { }

  async createMentorProfile(userId: number, payload: CreateMentorProfileDto) {
    const user = await this.prisma.user.findUnique({ where: { id: userId } });
    if (!user) throw new NotFoundException("User not found");

    if (user.role !== "MENTOR") {
      throw new ForbiddenException("Only mentors can create a profile");
    }

    const profile = await this.prisma.mentorProfile.create({
      data: {
        userId,
        about: payload.about,
        job: payload.job,
        experience: payload.experience,
        telegram: payload.telegram,
        instagram: payload.instagram,
        linkedin: payload.linkedin,
        facebook: payload.facebook,
        github: payload.github,
        website: payload.website
      }
    });

    return {
      success: true,
      message: "Mentor profile created successfully",
      data: profile
    };
  }
  async resetMentorProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { mentorProfile: true }
    });

    if (!user) throw new NotFoundException("User not found");
    if (user.role !== "MENTOR") throw new ForbiddenException("Only mentors can be reset");

    if (!user.mentorProfile) {
      return {
        success: true,
        message: "Mentor profile does not exist, nothing to reset",
      };
    }

    const resetProfile = await this.prisma.mentorProfile.update({
      where: { userId: userId },
      data: {
        about: null,
        job: null,
        experience: 0,
        telegram: null,
        instagram: null,
        linkedin: null,
        facebook: null,
        github: null,
        website: null
      }
    });

    return {
      success: true,
      message: "Mentor profile reset successfully",
      data: resetProfile
    };
  }

  async findAllUsers(roleQuery?: string, courseQuery?: string) {
    let roleFilter: any = undefined;

    if (roleQuery) {
      const roleEnum = UserRole[roleQuery.toUpperCase() as keyof typeof UserRole];
      if (roleEnum) {
        roleFilter = { role: roleEnum };
      }
    }

    const users = await this.prisma.user.findMany({
      where: {
        ...(roleFilter && roleFilter),
        ...(courseQuery && {
          courses: {
            some: {
              name: { contains: courseQuery, mode: 'insensitive' }
            }
          }
        })
      },
      include: { mentorProfile: true, courses: true }
    });

    return {
      success: true,
      data: users
    };
  }
  async deleteMentorById(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { mentorProfile: true }
    });

    if (!user) throw new NotFoundException("User not found");

    if (user.role !== "MENTOR") {
      throw new ForbiddenException("Only mentors can be deleted using this endpoint");
    }

    if (user.mentorProfile) {
      await this.prisma.mentorProfile.delete({
        where: { userId: userId }
      });
    }



    return {
      success: true,
      message: "Mentor deleted successfully"
    };
  }
  async updateMentorProfile(userId: number, payload: UpdateMentorProfileDto) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { mentorProfile: true }
    });

    if (!user) throw new NotFoundException("User not found");
    if (user.role !== "MENTOR") throw new ForbiddenException("Only mentors have profiles");

    if (!user.mentorProfile) throw new NotFoundException("Mentor profile not found");

    const updatedProfile = await this.prisma.mentorProfile.update({
      where: { userId },
      data: {
        ...(payload.about && { about: payload.about }),
        ...(payload.job && { job: payload.job }),
        ...(payload.experience !== undefined && { experience: payload.experience }),
        ...(payload.telegram && { telegram: payload.telegram }),
        ...(payload.instagram && { instagram: payload.instagram }),
        ...(payload.linkedin && { linkedin: payload.linkedin }),
        ...(payload.facebook && { facebook: payload.facebook }),
        ...(payload.github && { github: payload.github }),
        ...(payload.website && { website: payload.website }),
      }
    });

    return {
      success: true,
      message: "Mentor profile updated successfully",
      data: updatedProfile
    };
  }
  async getMentorProfileById(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: { mentorProfile: true }
    });

    if (!user) throw new NotFoundException("User not found");
    if (user.role !== "MENTOR") throw new ForbiddenException("Only mentors have profiles");
    if (!user.mentorProfile) throw new NotFoundException("Mentor profile not found");

    return {
      success: true,
      data: user.mentorProfile
    };
  }
  
}