import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger"
import { IsMobilePhone, IsString, IsStrongPassword } from "class-validator"

export class CreateUserDto {
    @ApiProperty()
    @IsString()
    @IsMobilePhone("uz-UZ")
    phone: string

    @ApiProperty()
    @IsString()
    @IsStrongPassword()
    password:string

    @ApiProperty()
    @IsString()
    fullName:string

    @ApiPropertyOptional({type:'string', format:"binary"})
    image:string

}

