import { Controller, Get, Post, Body, Patch, Param, Delete, UseInterceptors, UploadedFile } from '@nestjs/common'
import { AuthService } from './auth.service';
import { ApiBody, ApiConsumes } from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { LoginDto, RegisterDto } from './dto/create-auth.dto';
import { CloudinaryService } from 'src/core/cloudinary/cloudinary.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService, private readonly cloudinaryService: CloudinaryService) { }
  @Post("register")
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
  async register(@Body() payload: RegisterDto, @UploadedFile() image: Express.Multer.File) {
    if(image){
      payload.image=await this.cloudinaryService.uploadFile(image)
    }

    return this.authService.register(payload)
  }

  @Post("login")
  async login(@Body() payload:LoginDto){
    return  this.authService.login(payload)
  }

}
