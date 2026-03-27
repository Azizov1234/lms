import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateExamResultDto } from './create-exam-result.dto';
import { IsBoolean, IsInt, IsOptional } from 'class-validator';

export class UpdateExamResultDto extends PartialType(CreateExamResultDto) {
    @ApiPropertyOptional()
    @IsOptional()
    @IsBoolean()
    passed?: boolean;

    @ApiPropertyOptional()

    @IsOptional()
    @IsInt()
    corrects?: number;

    @ApiPropertyOptional()

    @IsOptional()
    @IsInt()
    wrongs?: number;
}