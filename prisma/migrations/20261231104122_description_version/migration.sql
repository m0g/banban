-- AlterTable
-- Written by hand: Prisma would rebuild the table, which comments and attachments reference
ALTER TABLE "Card" ADD COLUMN "descVersion" INTEGER NOT NULL DEFAULT 0;
