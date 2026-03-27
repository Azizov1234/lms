import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, IsOptional, IsEnum, IsBoolean, IsUrl } from 'class-validator';
import { CourseLevel } from '@prisma/client';
import { Type } from 'class-transformer';

export class CreateCourseDto {
    @ApiProperty({ example: 'NestJS Backend Course' })
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty({ example: 'Full backend course about NestJS' })
    @IsString()
    @IsNotEmpty()
    about: string;

    @ApiProperty({ example: 100 })
    @Type(() => Number)
    @IsNumber()
    price: number;

    @ApiProperty({ example: 'https://image.com/banner.jpg', type: "string", format: "binary" })
    banner: string;

    @ApiPropertyOptional({ example: 'https://video.com/intro.mp4', required: false, type: "string", format: "binary" })
    @IsOptional()
    introVideo?: string;

    @ApiProperty({ enum: CourseLevel })
    @IsEnum(CourseLevel)
    level: CourseLevel;

    @ApiProperty({ example: false, required: false })
    @IsOptional()
    @IsBoolean()
    published?: boolean;

    @ApiProperty({ example: 1 })
    @Type(() => Number)
    @IsNumber()
    categoryId: number;

    @ApiProperty({ example: 2 })
    @Type(() => Number)
    @IsNumber()
    mentorId: number;
}