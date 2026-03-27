import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsOptional, IsString } from 'class-validator';

export class CreateHomeworkDto {
    @ApiProperty()
    @IsString()
    task: string;

    @ApiPropertyOptional({ type: "string", format: "binary" })
    @IsOptional()
    file: string;

    @IsInt()
    lessonId: number;
}