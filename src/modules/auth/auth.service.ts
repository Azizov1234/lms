import { BadRequestException, ConflictException, Injectable, UnauthorizedException } from '@nestjs/common';
import { LoginDto, RegisterDto } from './dto/create-auth.dto';
import { PrismaService } from 'src/core/database/prisma.service';
import { JwtUtilsService } from 'src/common/utils/jwt.service';
import { BcryptUtilsService } from 'src/common/utils/bcrypt.service';

@Injectable()
export class AuthService {
    constructor(private readonly prisma: PrismaService,
        private readonly jwt: JwtUtilsService,
        private readonly bcrypt: BcryptUtilsService
    ) { }
    async register(payload: RegisterDto) {
        const existPhone = await this.prisma.user.findUnique({
            where: {
                phone: payload.phone
            }
        })
        if (existPhone) throw new ConflictException("Phone is already used ")

        const data = await this.prisma.user.create({
            data: {
                phone: payload.phone,
                password: await this.bcrypt.genarateHashPass(payload.password),
                fullName: payload.fullName,
                image: payload.image
            }
        })
        return {
            success: true,
            message: "User successfully created",
            accessToken: this.jwt.genarateToken(data)

        }
    }
    async login(payload: LoginDto) {
        const existPhone = await this.prisma.user.findUnique({
            where: {
                phone: payload.phone
            }
        })
        if (!existPhone) throw new UnauthorizedException("Phone or password is wrong !")

        const isMatch = await this.bcrypt.comparePasswords(payload.password, existPhone.password)
        if (!isMatch) throw new BadRequestException("Phone or password is wrong !")

        return {
            success: true,
            message: "You're welcome !",
            accessToken: this.jwt.genarateToken(existPhone)

        }
    }
}
