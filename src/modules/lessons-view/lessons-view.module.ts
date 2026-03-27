import { Module } from '@nestjs/common';
import { LessonsViewService } from './lessons-view.service';
import { LessonsViewController } from './lessons-view.controller';

@Module({
  controllers: [LessonsViewController],
  providers: [LessonsViewService],
})
export class LessonsViewModule {}
