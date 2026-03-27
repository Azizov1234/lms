-- DropIndex
DROP INDEX "SectionLesson_name_key";

-- AlterTable
ALTER TABLE "Homework" ADD COLUMN     "status" "Status" NOT NULL DEFAULT 'active';

-- AddForeignKey
ALTER TABLE "ExamResult" ADD CONSTRAINT "ExamResult_userId_fkey" FOREIGN KEY ("userId") REFERENCES "User"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "ExamResult" ADD CONSTRAINT "ExamResult_sectionLessonId_fkey" FOREIGN KEY ("sectionLessonId") REFERENCES "SectionLesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
