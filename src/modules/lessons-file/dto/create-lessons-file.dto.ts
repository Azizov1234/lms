import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateLessonsFileDto {
  @ApiProperty({
    example: 'https://res.cloudinary.com/file.pdf',
  })
  file: string;

  @ApiProperty({
    example: 'Bu dars uchun qo‘shimcha material',
    required: false,
  })
  @IsOptional()
  @IsString()
  note?: string;

  @ApiProperty({
    example: 1,
  })
  @Type(()=>Number)
  @IsInt()
  lessonId: number;
}