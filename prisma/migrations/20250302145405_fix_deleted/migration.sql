/*
  Warnings:

  - You are about to drop the column `is_eleted` on the `User` table. All the data in the column will be lost.

*/
-- AlterTable
ALTER TABLE "User" DROP COLUMN "is_eleted",
ADD COLUMN     "is_deleted" BOOLEAN NOT NULL DEFAULT false;
