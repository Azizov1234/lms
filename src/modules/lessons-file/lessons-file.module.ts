import { Module } from '@nestjs/common';
import { LessonsFileService } from './lessons-file.service';
import { LessonsFileController } from './lessons-file.controller';

@Module({
  controllers: [LessonsFileController],
  providers: [LessonsFileService],
})
export class LessonsFileModule {}
