import { Module } from '@nestjs/common';
import { SectionLessonController } from './section-lessons.controller';
import { SectionLessonService } from './section-lessons.service';


@Module({
  controllers: [SectionLessonController],
  providers: [SectionLessonService],
})
export class SectionLessonsModule {}
