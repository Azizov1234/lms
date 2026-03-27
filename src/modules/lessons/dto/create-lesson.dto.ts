import { IsInt, IsNotEmpty, IsString } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
import { Type } from 'class-transformer';

export class CreateLessonDto {
  @ApiProperty({ example: 'Lesson 1' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ example: 'Lesson haqida' })
  @IsString()
  @IsNotEmpty()
  about: string;

  @ApiProperty({ example: 1 })
  @Type(()=>Number)
  @IsInt()
  sectionId: number;

  @ApiProperty({type:"string", format:"binary"})
  video:string
}