import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsInt, IsString, IsOptional } from 'class-validator';

export class CreateSectionLessonDto {
    @ApiProperty()
    @IsString()
    @IsNotEmpty()
    name: string;

    @ApiProperty()
    @IsInt()
    courseId: number;
}


export class UpdateSectionLessonDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    name?: string;
}


export class SearchSectionLessonDto {
    @ApiProperty()
    @IsOptional()
    @IsString()
    name?: string;
}