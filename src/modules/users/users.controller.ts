import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile, Query, Req, UseGuards } from '@nestjs/common';
import { UsersService } from './users.service';
import { CreateUserDto } from './dto/create-user.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { ApiBearerAuth, ApiBody, ApiConsumes, ApiQuery } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { CloudinaryService } from 'src/core/cloudinary/cloudinary.service';
import { AuthGuard } from 'src/common/guards/jwt-auth.guard';
import { RoleGuard } from 'src/common/guards/role.guard';
import { Roles } from 'src/common/decorators/role';
import { UserRole } from '@prisma/client';
import { RoleQueryDto } from './dto/querys.dto';

@ApiBearerAuth()
@Controller('users')
export class UsersController {
  constructor(
    private readonly usersService: UsersService,
    private readonly cloudinaryService: CloudinaryService
  ) { }

  // @UseGuards(AuthGuard, RoleGuard)
  // @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Post("create/admin")
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        phone: { type: "string", example: "+998 99 999 0099" },
        password: { type: "string", example: "Azizov_09" },
        fullName: { type: "string", example: "" },
        image: { type: "string", format: "binary" }
      }
    }
  })
  @UseInterceptors(FileInterceptor("image"))
  async createAdmin(@Body() payload: CreateUserDto, @UploadedFile() image: Express.Multer.File) {
    if (image) payload.image = await this.cloudinaryService.uploadFile(image);
    return this.usersService.createAdmin(payload);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Post("create/mentor")
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        phone: { type: "string", example: "+998 99 999 0099" },
        password: { type: "string", example: "Azizov_09" },
        fullName: { type: "string", example: "" },
        image: { type: "string", format: "binary" }
      }
    }
  })
  @UseInterceptors(FileInterceptor("image"))
  async createMentor(@Body() payload: CreateUserDto, @UploadedFile() image: Express.Multer.File) {
    if (image) payload.image = await this.cloudinaryService.uploadFile(image)
    return this.usersService.createMentor(payload)
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Post("create/assistant")
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        phone: { type: "string", example: "+998 99 999 0099" },
        password: { type: "string", example: "Azizov_09" },
        fullName: { type: "string", example: "" },
        image: { type: "string", format: "binary" }
      }
    }
  })
  @UseInterceptors(FileInterceptor("image"))
  async createAssistant(@Body() payload: CreateUserDto, @UploadedFile() image: Express.Multer.File) {
    if (image) payload.image = await this.cloudinaryService.uploadFile(image)
    return this.usersService.createAssistant(payload)
  }

  @UseGuards(AuthGuard)
  @Patch('update/me')
  @ApiConsumes("multipart/form-data")
  @ApiBody({
    schema: {
      type: "object",
      properties: {
        fullName: { type: "string", example: "New Name" },
        password: { type: "string", example: "newPassword123" },
        image: { type: "string", format: "binary" }
      }
    }
  })
  @UseInterceptors(FileInterceptor("image"))

  async updateMe(@Req() req: Request, @Body() payload: UpdateUserDto, @UploadedFile() image: Express.Multer.File) {
    if (image) payload.image = await this.cloudinaryService.uploadFile(image)
    return this.usersService.updateMe(req["user"].id, payload)
  }


  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.ADMIN, UserRole.SUPERADMIN)
  @Get("all")
  @ApiQuery({
    name: 'role',
    required: false,
    enum: UserRole,
  })
  findAllUsers(@Query('role') role?: string) {
    return this.usersService.findAllUsers(role)
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Get('find/one/:id')
  findUserById(@Param('id') id: string) {
    return this.usersService.findById(Number(id))
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Get('find/one/phone/:phone')
  findUserByPhone(@Param('phone') phone: string) {
    return this.usersService.findByPhone(phone);
  }

  @UseGuards(AuthGuard, RoleGuard)
  @Roles(UserRole.SUPERADMIN, UserRole.ADMIN)
  @Delete('delete/:id')
  deleteUser(@Param('id') id: string) {
    return this.usersService.deleteUser(Number(id))
  }
}