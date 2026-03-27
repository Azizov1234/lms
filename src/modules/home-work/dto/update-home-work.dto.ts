import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';
import { CreateHomeworkDto } from './create-home-work.dto';

export class UpdateHomeWorkDto extends PartialType(CreateHomeworkDto) { }



import { IsOptional, IsString } from 'class-validator';

export class UpdateStudentSubmissionDto {
    @ApiPropertyOptional()
    @IsOptional()
    @IsString()
    text?: string;
}


import { IsEnum } from 'class-validator';
import { HomeworkSubStatus } from '@prisma/client';

export class ReviewSubmissionDto {
    @ApiProperty()
    @IsEnum(HomeworkSubStatus)
    status: HomeworkSubStatus;

    @ApiPropertyOptional()

    @IsOptional()
    @IsString()
    reason?: string;
}