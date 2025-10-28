/*
  Warnings:

  - You are about to drop the column `budget` on the `entry` table. All the data in the column will be lost.
  - You are about to drop the column `createdAt` on the `entry` table. All the data in the column will be lost.
  - You are about to drop the column `duration` on the `entry` table. All the data in the column will be lost.
  - You are about to drop the column `location` on the `entry` table. All the data in the column will be lost.
  - You are about to drop the column `other` on the `entry` table. All the data in the column will be lost.
  - You are about to drop the column `title` on the `entry` table. All the data in the column will be lost.
  - You are about to drop the column `updatedAt` on the `entry` table. All the data in the column will be lost.
  - You are about to drop the column `yearTime` on the `entry` table. All the data in the column will be lost.
  - Added the required column `language` to the `Entry` table without a default value. This is not possible if the table is not empty.
  - Added the required column `link` to the `Entry` table without a default value. This is not possible if the table is not empty.
  - Added the required column `name` to the `Entry` table without a default value. This is not possible if the table is not empty.
  - Added the required column `year` to the `Entry` table without a default value. This is not possible if the table is not empty.

*/
-- AlterTable
ALTER TABLE `entry` DROP COLUMN `budget`,
    DROP COLUMN `createdAt`,
    DROP COLUMN `duration`,
    DROP COLUMN `location`,
    DROP COLUMN `other`,
    DROP COLUMN `title`,
    DROP COLUMN `updatedAt`,
    DROP COLUMN `yearTime`,
    ADD COLUMN `language` VARCHAR(191) NOT NULL,
    ADD COLUMN `link` VARCHAR(191) NOT NULL,
    ADD COLUMN `name` VARCHAR(191) NOT NULL,
    ADD COLUMN `year` INTEGER NOT NULL;
