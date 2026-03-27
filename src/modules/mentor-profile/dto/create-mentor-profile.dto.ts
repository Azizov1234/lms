
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString, IsInt, Min } from 'class-validator';


export class CreateMentorProfileDto {
    @ApiPropertyOptional({ example: "I am a coding mentor" })
    @IsOptional()
    @IsString()
    about?: string;

    @ApiPropertyOptional({ example: "Software Engineer" })
    @IsOptional()
    @IsString()
    job?: string;

    @ApiProperty({ example: 5 })
    @IsOptional()
    @IsInt()
    @Min(0)
    experience: number;

    @ApiPropertyOptional({ example: "@mentor" })
    @IsOptional()
    @IsString()
    telegram?: string;

    @ApiPropertyOptional({ example: "instagram.com/mentor" })
    @IsOptional()
    @IsString()
    instagram?: string;

    @ApiPropertyOptional({ example: "linkedin.com/in/mentor" })
    @IsOptional()
    @IsString()
    linkedin?: string;

    @ApiPropertyOptional({ example: "facebook.com/mentor" })
    @IsOptional()
    @IsString()
    facebook?: string;

    @ApiPropertyOptional({ example: "github.com/mentor" })
    @IsOptional()
    @IsString()
    github?: string;

    @ApiPropertyOptional({ example: "mentorwebsite.com" })
    @IsOptional()
    @IsString()
    website?: string;
}