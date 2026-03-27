import { PartialType } from '@nestjs/swagger';
import { CreateHomeWorkSubmissionDto } from './create-home-work-submission.dto';

export class UpdateHomeWorkSubmissionDto extends PartialType(CreateHomeWorkSubmissionDto) {}
