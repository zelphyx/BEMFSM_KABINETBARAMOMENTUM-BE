-- CreateEnum
CREATE TYPE "TipeBidangBiro" AS ENUM ('BIDANG', 'BIRO');

-- CreateEnum
CREATE TYPE "StatusProker" AS ENUM ('BELUM_MULAI', 'BERJALAN', 'SELESAI');

-- CreateEnum
CREATE TYPE "StatusPostAcara" AS ENUM ('DRAFT', 'PUBLISHED');

-- CreateEnum
CREATE TYPE "StatusAgenda" AS ENUM ('UPCOMING', 'ONGOING', 'DONE', 'CANCELLED');

-- CreateEnum
CREATE TYPE "RoleAdmin" AS ENUM ('SUPER_ADMIN', 'ADMIN');

-- CreateTable
CREATE TABLE "admin" (
    "id" SERIAL NOT NULL,
    "username" TEXT NOT NULL,
    "password" TEXT NOT NULL,
    "nama" TEXT NOT NULL,
    "role" "RoleAdmin" NOT NULL DEFAULT 'ADMIN',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "admin_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "bidang_biro" (
    "id" SERIAL NOT NULL,
    "nama" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "deskripsi" TEXT,
    "foto_cover" VARCHAR(500),
    "tipe" "TipeBidangBiro" NOT NULL,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "bidang_biro_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "anggota" (
    "id" SERIAL NOT NULL,
    "bidang_biro_id" INTEGER NOT NULL,
    "nama" VARCHAR(255) NOT NULL,
    "foto" VARCHAR(500),
    "jabatan" VARCHAR(255),
    "angkatan" VARCHAR(10),
    "linkedin" VARCHAR(500),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "anggota_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "proker" (
    "id" SERIAL NOT NULL,
    "bidang_biro_id" INTEGER NOT NULL,
    "nama" VARCHAR(255) NOT NULL,
    "deskripsi" TEXT,
    "tanggal_mulai" DATE,
    "tanggal_selesai" DATE,
    "status" "StatusProker" NOT NULL DEFAULT 'BELUM_MULAI',
    "foto" VARCHAR(500),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "proker_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "post_acara" (
    "id" SERIAL NOT NULL,
    "proker_id" INTEGER NOT NULL,
    "anggota_id" INTEGER NOT NULL,
    "judul" VARCHAR(255) NOT NULL,
    "slug" VARCHAR(255) NOT NULL,
    "konten" TEXT,
    "thumbnail" VARCHAR(500),
    "status" "StatusPostAcara" NOT NULL DEFAULT 'DRAFT',
    "published_at" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "post_acara_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "agenda" (
    "id" SERIAL NOT NULL,
    "proker_id" INTEGER NOT NULL,
    "judul" VARCHAR(255) NOT NULL,
    "deskripsi" TEXT,
    "waktu_mulai" TIMESTAMP(3) NOT NULL,
    "waktu_selesai" TIMESTAMP(3) NOT NULL,
    "lokasi" VARCHAR(255),
    "status" "StatusAgenda" NOT NULL DEFAULT 'UPCOMING',
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "agenda_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "instapost" (
    "id" SERIAL NOT NULL,
    "proker_id" INTEGER NOT NULL,
    "caption" TEXT,
    "gambar_url" VARCHAR(500) NOT NULL,
    "link_instagram" VARCHAR(500),
    "tanggal_post" TIMESTAMP(3),
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "instapost_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "admin_username_key" ON "admin"("username");

-- CreateIndex
CREATE UNIQUE INDEX "bidang_biro_slug_key" ON "bidang_biro"("slug");

-- CreateIndex
CREATE UNIQUE INDEX "post_acara_slug_key" ON "post_acara"("slug");

-- AddForeignKey
ALTER TABLE "anggota" ADD CONSTRAINT "anggota_bidang_biro_id_fkey" FOREIGN KEY ("bidang_biro_id") REFERENCES "bidang_biro"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "proker" ADD CONSTRAINT "proker_bidang_biro_id_fkey" FOREIGN KEY ("bidang_biro_id") REFERENCES "bidang_biro"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_acara" ADD CONSTRAINT "post_acara_proker_id_fkey" FOREIGN KEY ("proker_id") REFERENCES "proker"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "post_acara" ADD CONSTRAINT "post_acara_anggota_id_fkey" FOREIGN KEY ("anggota_id") REFERENCES "anggota"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "agenda" ADD CONSTRAINT "agenda_proker_id_fkey" FOREIGN KEY ("proker_id") REFERENCES "proker"("id") ON DELETE CASCADE ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "instapost" ADD CONSTRAINT "instapost_proker_id_fkey" FOREIGN KEY ("proker_id") REFERENCES "proker"("id") ON DELETE CASCADE ON UPDATE CASCADE;
