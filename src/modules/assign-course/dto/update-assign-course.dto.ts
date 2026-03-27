import { PartialType } from '@nestjs/swagger';
import { CreateAssignCourseDto } from './create-assign-course.dto';

export class UpdateAssignCourseDto extends PartialType(CreateAssignCourseDto) {}
