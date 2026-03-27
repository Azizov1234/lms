import { Module } from '@nestjs/common';
import { HomeworkController } from './home-work.controller';
import { HomeworkService } from './home-work.service';


@Module({
  controllers: [HomeworkController],
  providers: [HomeworkService],
})
export class HomeWorkModule {}
