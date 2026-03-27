import { Global, Module } from "@nestjs/common";
import { JwtUtilsService } from "./jwt.service";
import { JwtModule } from "@nestjs/jwt";
import { BcryptUtilsService } from "./bcrypt.service";
import { ConfigModule, ConfigService } from "@nestjs/config";

@Global()
@Module({
    imports: [
        JwtModule.registerAsync({
            imports: [ConfigModule], // 1. ConfigModule-ni bu yerga chaqiramiz
            inject: [ConfigService], // 2. Undan "ConfigService" degan asbobni olamiz
            useFactory: async (configService: ConfigService) => ({ // 3. Zavod (Factory) ichida:
                secret: configService.get<string>('JWT_SECRET_KEY'), // 4. .env ichidan kalitni sug'urib olamiz
                signOptions: {
                    expiresIn: "90m",
                },
            }),
        }),
    ],
    providers: [JwtUtilsService, BcryptUtilsService],
    exports: [JwtUtilsService, BcryptUtilsService]
})
export class SecurityModule { }