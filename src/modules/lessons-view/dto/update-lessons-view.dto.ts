import { PartialType } from '@nestjs/swagger';
import { CreateLessonsViewDto } from './create-lessons-view.dto';

export class UpdateLessonsViewDto extends PartialType(CreateLessonsViewDto) {}
