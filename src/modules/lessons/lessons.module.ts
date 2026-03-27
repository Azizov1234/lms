import { Module } from '@nestjs/common';
import { LessonController } from './lessons.controller';
import { LessonService } from './lessons.service';


@Module({
  controllers: [LessonController],
  providers: [LessonService],
})
export class LessonsModule {}
