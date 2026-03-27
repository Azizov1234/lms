/*
  Warnings:

  - You are about to drop the column `SectionLessonId` on the `Exam` table. All the data in the column will be lost.
  - You are about to drop the column `SectionLessonId` on the `ExamResult` table. All the data in the column will be lost.
  - You are about to drop the column `sectionId` on the `LastActivity` table. All the data in the column will be lost.
  - The `courseId` column on the `LastActivity` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The `lessonId` column on the `LastActivity` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `Lesson` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - The `id` column on the `Lesson` table would be dropped and recreated. This will lead to data loss if there is data in the column.
  - The primary key for the `LessonView` table will be changed. If it partially fails, the table could be left without primary key constraint.
  - You are about to drop the column `SectionLessonId` on the `StudentExamQuestion` table. All the data in the column will be lost.
  - A unique constraint covering the columns `[lessonId,userId]` on the table `LessonView` will be added. If there are existing duplicate values, this will fail.
  - A unique constraint covering the columns `[courseId,userId]` on the table `Rating` will be added. If there are existing duplicate values, this will fail.
  - Added the required column `sectionLessonId` to the `Exam` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sectionLessonId` to the `ExamResult` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `lessonId` on the `Homework` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `lessonId` on the `LessonFile` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `lessonId` on the `LessonView` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Changed the type of `courseId` on the `Question` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.
  - Added the required column `sectionLessonId` to the `StudentExamQuestion` table without a default value. This is not possible if the table is not empty.
  - Changed the type of `examId` on the `StudentExamQuestion` table. No cast exists, the column would be dropped and recreated, which cannot be done if there is data, since the column is required.

*/
-- DropForeignKey
ALTER TABLE "Homework" DROP CONSTRAINT "Homework_lessonId_fkey";

-- DropForeignKey
ALTER TABLE "LessonFile" DROP CONSTRAINT "LessonFile_lessonId_fkey";

-- DropForeignKey
ALTER TABLE "LessonView" DROP CONSTRAINT "LessonView_lessonId_fkey";

-- AlterTable
ALTER TABLE "Exam" DROP COLUMN "SectionLessonId",
ADD COLUMN     "sectionLessonId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "ExamResult" DROP COLUMN "SectionLessonId",
ADD COLUMN     "sectionLessonId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "Homework" DROP COLUMN "lessonId",
ADD COLUMN     "lessonId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "LastActivity" DROP COLUMN "sectionId",
ADD COLUMN     "sectionLessonId" INTEGER,
DROP COLUMN "courseId",
ADD COLUMN     "courseId" INTEGER,
DROP COLUMN "lessonId",
ADD COLUMN     "lessonId" INTEGER,
ALTER COLUMN "updatedAt" DROP DEFAULT;

-- AlterTable
ALTER TABLE "Lesson" DROP CONSTRAINT "Lesson_pkey",
DROP COLUMN "id",
ADD COLUMN     "id" SERIAL NOT NULL,
ADD CONSTRAINT "Lesson_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "LessonFile" DROP COLUMN "lessonId",
ADD COLUMN     "lessonId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "LessonView" DROP CONSTRAINT "LessonView_pkey",
ADD COLUMN     "id" SERIAL NOT NULL,
DROP COLUMN "lessonId",
ADD COLUMN     "lessonId" INTEGER NOT NULL,
ADD CONSTRAINT "LessonView_pkey" PRIMARY KEY ("id");

-- AlterTable
ALTER TABLE "Question" DROP COLUMN "courseId",
ADD COLUMN     "courseId" INTEGER NOT NULL;

-- AlterTable
ALTER TABLE "StudentExamQuestion" DROP COLUMN "SectionLessonId",
ADD COLUMN     "sectionLessonId" INTEGER NOT NULL,
DROP COLUMN "examId",
ADD COLUMN     "examId" INTEGER NOT NULL;

-- CreateIndex
CREATE UNIQUE INDEX "Homework_lessonId_key" ON "Homework"("lessonId");

-- CreateIndex
CREATE UNIQUE INDEX "LessonView_lessonId_userId_key" ON "LessonView"("lessonId", "userId");

-- CreateIndex
CREATE UNIQUE INDEX "Rating_courseId_userId_key" ON "Rating"("courseId", "userId");

-- AddForeignKey
ALTER TABLE "LessonView" ADD CONSTRAINT "LessonView_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "LessonFile" ADD CONSTRAINT "LessonFile_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Homework" ADD CONSTRAINT "Homework_lessonId_fkey" FOREIGN KEY ("lessonId") REFERENCES "Lesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "Exam" ADD CONSTRAINT "Exam_sectionLessonId_fkey" FOREIGN KEY ("sectionLessonId") REFERENCES "SectionLesson"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "StudentExamQuestion" ADD CONSTRAINT "StudentExamQuestion_examId_fkey" FOREIGN KEY ("examId") REFERENCES "Exam"("id") ON DELETE RESTRICT ON UPDATE CASCADE;
