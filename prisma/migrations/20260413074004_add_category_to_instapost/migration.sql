-- CreateEnum
CREATE TYPE "CategoryInstapost" AS ENUM ('KEGIATAN', 'INFORMASI', 'PENGUMUMAN', 'PRESTASI', 'LAINNYA');

-- AlterTable
ALTER TABLE "instapost" ADD COLUMN     "category" "CategoryInstapost" NOT NULL DEFAULT 'LAINNYA';
