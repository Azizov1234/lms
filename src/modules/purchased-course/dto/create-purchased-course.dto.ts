import { IsInt, IsEnum, IsOptional, IsNumber } from 'class-validator';
import { PaidVia } from '@prisma/client';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreatePurchasedCourseDto {
  @ApiProperty({ example: 10 })
  @IsInt()
  courseId: number;

  @ApiProperty({ enum: PaidVia, example: PaidVia.PAYME })
  @IsEnum(PaidVia)
  paidVia: PaidVia;

  @ApiPropertyOptional({ example: 100000 })
  @IsOptional()
  @IsNumber()
  amount?: number;
}