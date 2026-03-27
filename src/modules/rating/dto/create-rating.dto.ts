import { IsInt, IsString, Min, Max } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateRatingDto {
  @ApiProperty({ example: 5, description: '1-5 oralig‘ida ball' })
  @IsInt()
  @Min(1)
  @Max(5)
  rate: number;

  @ApiProperty({ example: 'Course juda yaxshi!' })
  @IsString()
  comment: string;

  @ApiProperty({ example: 10, description: 'Course ID' })
  @IsInt()
  courseId: number;
}