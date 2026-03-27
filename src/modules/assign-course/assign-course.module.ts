import { Module } from '@nestjs/common';
import { AssignedCourseService } from './assign-course.service';
import { AssignedCourseController } from './assign-course.controller';

@Module({
  controllers: [AssignedCourseController],
  providers: [AssignedCourseService],
})
export class AssignCourseModule {}
