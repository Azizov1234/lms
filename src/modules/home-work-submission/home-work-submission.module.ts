import { Module } from '@nestjs/common';
import { HomeworkSubmissionController } from './home-work-submission.controller';
import { HomeworkSubmissionService } from './home-work-submission.service';


@Module({
  controllers: [HomeworkSubmissionController],
  providers: [HomeworkSubmissionService],
})
export class HomeWorkSubmissionModule {}
