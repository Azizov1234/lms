import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { PrismaModule } from './core/database/prisma.module';
import { JwtModule } from '@nestjs/jwt';
import { CloudinaryModule } from './core/cloudinary/cloudinary.module';
import { SecurityModule } from './common/utils/security.module';
import { UsersModule } from './modules/users/users.module';
import { MentorProfileModule } from './modules/mentor-profile/mentor-profile.module';
import { CourseCategoryModule } from './modules/course-category/course-category.module';
import { CourseModule } from './modules/course/course.module';
import { AssignCourseModule } from './modules/assign-course/assign-course.module';
import { PurchasedCourseModule } from './modules/purchased-course/purchased-course.module';
import { RatingModule } from './modules/rating/rating.module';
import { SectionLessonsModule } from './modules/section-lessons/section-lessons.module';
import { LessonsModule } from './modules/lessons/lessons.module';
import { LessonsViewModule } from './modules/lessons-view/lessons-view.module';
import { LessonsFileModule } from './modules/lessons-file/lessons-file.module';
import { HomeWorkModule } from './modules/home-work/home-work.module';
import { HomeWorkSubmissionModule } from './modules/home-work-submission/home-work-submission.module';
import { ExamModule } from './modules/exam/exam.module';
import { StudentExamQuestionModule } from './modules/student-exam-question/student-exam-question.module';
import { ExamResultModule } from './modules/exam-result/exam-result.module';


@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),

    JwtModule.registerAsync({
      global: true,
      inject: [ConfigService],
      useFactory: (config: ConfigService) => ({
        secret: config.get<string>('JWT_SECRET'),
        signOptions: {
          expiresIn: config.get<string>('JWT_EXPIRES') || '1h',
        },
      } as any),
    }),
    SecurityModule,
    CloudinaryModule,
    PrismaModule,
    AuthModule,
    UsersModule,
    MentorProfileModule,
    CourseCategoryModule,
    CourseModule,
    AssignCourseModule,
    PurchasedCourseModule,
    RatingModule,
    SectionLessonsModule,
    LessonsModule,
    LessonsViewModule,
    LessonsFileModule,
    HomeWorkModule,
    HomeWorkSubmissionModule,
    ExamModule,
    StudentExamQuestionModule,
    ExamResultModule,
  ]
})
export class AppModule { }
