import { ApiProperty } from '@nestjs/swagger';
import { IsString } from 'class-validator';

export class CreateCourseCategoryDto {
  @ApiProperty({ description: 'Category nomi', example: 'Web Development' })
  @IsString()
  name: string;
}