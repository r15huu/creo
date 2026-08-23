/*
  Warnings:

  - A unique constraint covering the columns `[versionName]` on the table `Resume` will be added. If there are existing duplicate values, this will fail.

*/
-- CreateIndex
CREATE UNIQUE INDEX "Resume_versionName_key" ON "Resume"("versionName");
