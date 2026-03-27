import { ConflictException, Injectable } from '@nestjs/common';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { JwtUtilsService } from 'src/common/utils/jwt.service';
import { BcryptUtilsService } from 'src/common/utils/bcrypt.service';
import { ForbiddenException, NotFoundException } from '@nestjs/common';
import { RoleQueryDto } from './dto/querys.dto';
import { ApiConsumes } from '@nestjs/swagger';

@Injectable()
export class UsersService {
  constructor(private readonly prisma: PrismaService, private readonly jwt: JwtUtilsService, private readonly bcrypt: BcryptUtilsService) { }
  async createAdmin(payload: CreateUserDto) {
    const existPhone = await this.prisma.user.findUnique({
      where: {
        phone: payload.phone,
        status: "active"
      }
    })
    if (existPhone) throw new ConflictException("Phone is already used ")

    const data = await this.prisma.user.create({
      data: {
        phone: payload.phone,
        password: await this.bcrypt.genarateHashPass(payload.password),
        fullName: payload.fullName,
        image: payload.image,
        role: "ADMIN"
      }
    })
    return {
      success: true,
      message: "User successfully created",
      accessToken: this.jwt.genarateToken(data)

    }

  }
  async createMentor(payload: CreateUserDto) {
    const existPhone = await this.prisma.user.findUnique({
      where: {
        phone: payload.phone,
        status: "active"
      }
    });

    if (existPhone) {
      throw new ConflictException("Phone is already used");
    }

    const data = await this.prisma.user.create({
      data: {
        phone: payload.phone,
        password: await this.bcrypt.genarateHashPass(payload.password),
        fullName: payload.fullName,
        image: payload.image,
        role: "MENTOR"
      }
    });

    return {
      success: true,
      message: "Mentor created successfully",
      accessToken: this.jwt.genarateToken(data),
      data
    };
  }
  async createAssistant(payload: CreateUserDto) {
    const existPhone = await this.prisma.user.findUnique({
      where: {
        phone: payload.phone,
        status: "active"
      }
    });

    if (existPhone) {
      throw new ConflictException("Phone is already used");
    }

    const data = await this.prisma.user.create({
      data: {
        phone: payload.phone,
        password: await this.bcrypt.genarateHashPass(payload.password),
        fullName: payload.fullName,
        image: payload.image,
        role: "ASSISTANT"
      }
    });

    return {
      success: true,
      message: "ASSISTANT created successfully",
      accessToken: this.jwt.genarateToken(data),
      data
    };
  }
  async updateMe(userId: number, payload: UpdateUserDto) {
    const user = await this.prisma.user.findUnique({
      where: {
        id: userId,
        status: "active"
      }
    });

    if (!user) {
      throw new NotFoundException("User not found");
    }



    let hashedPassword: string | undefined;

    if (payload.password) {
      hashedPassword = await this.bcrypt.genarateHashPass(payload.password);
    }

    const updatedUser = await this.prisma.user.update({
      where: { id: userId },
      data: {
        ...(payload.fullName && { fullName: payload.fullName }),
        ...(payload.image && { image: payload.image }),
        ...(hashedPassword && { password: hashedPassword })
      }
    });

    return {
      success: true,
      message: "Profile updated successfully",
      data: updatedUser
    };
  }
  async findAllUsers(roleQuery?: string) {
    let roleFilter: any = undefined;

    if (roleQuery) {
      const role = roleQuery.toUpperCase();

      if (["ADMIN", "MENTOR", "ASSISTANT", "STUDENT"].includes(role)) {
        roleFilter = { role };
      }
    }

    const users = await this.prisma.user.findMany({
      where: roleFilter ? roleFilter : undefined,
      include: {
        mentorProfile: true
      }
    });

    return {
      success: true,
      data: users
    };
  }
  async deleteUser(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id }
    });

    if (!user) {
      throw new NotFoundException("User not found");
    }

    await this.prisma.mentorProfile.deleteMany({
      where: { userId: id }
    });

    await this.prisma.user.update({
      where: { id },
      data: {
        status: "deleted"
      }
    });

    return {
      success: true,
      message: "User deleted successfully"
    };
  }
  async findById(id: number) {
    const user = await this.prisma.user.findUnique({
      where: { id },
      include: { mentorProfile: true }
    });

    if (!user) {
      throw new NotFoundException("User not found by id");
    }

    return {
      success: true,
      data: user
    };
  }
  async findByPhone(phone: string) {
    const user = await this.prisma.user.findUnique({
      where: { phone },
      include: { mentorProfile: true }
    });

    if (!user) {
      throw new NotFoundException("User not found by phone");
    }

    return {
      success: true,
      data: user
    };
  }
}
