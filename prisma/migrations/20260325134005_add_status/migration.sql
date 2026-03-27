/*
  Warnings:

  - A unique constraint covering the columns `[name]` on the table `SectionLesson` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "SectionLesson_name_key" ON "SectionLesson"("name");
