/*
  Warnings:

  - Added the required column `birthday` to the `Parent` table without a default value. This is not possible if the table is not empty.
  - Added the required column `bloodType` to the `Parent` table without a default value. This is not possible if the table is not empty.
  - Added the required column `sex` to the `Parent` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE "Parent" ADD COLUMN     "birthday" TIMESTAMP(3) NOT NULL,
ADD COLUMN     "bloodType" TEXT NOT NULL,
ADD COLUMN     "img" TEXT,
ADD COLUMN     "sex" "UserSex" NOT NULL;
