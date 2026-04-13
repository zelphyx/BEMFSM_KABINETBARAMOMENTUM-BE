import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreatePostAcaraDto, UpdatePostAcaraDto } from './dto/post-acara.dto.js';
import { generateSlug, createResponse, createPaginatedResponse } from '../common/helpers.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';

@Injectable()
export class PostAcaraService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreatePostAcaraDto) {
        // Verify proker exists
        const proker = await this.prisma.proker.findUnique({
            where: { id: dto.prokerId },
        });
        if (!proker) {
            throw new NotFoundException('Proker tidak ditemukan');
        }

        // Verify anggota exists
        const anggota = await this.prisma.anggota.findUnique({
            where: { id: dto.anggotaId },
        });
        if (!anggota) {
            throw new NotFoundException('Anggota tidak ditemukan');
        }

        // Generate unique slug
        let slug = generateSlug(dto.judul);
        const existingSlug = await this.prisma.postAcara.findUnique({
            where: { slug },
        });
        if (existingSlug) {
            slug = `${slug}-${Date.now()}`;
        }

        const postAcara = await this.prisma.postAcara.create({
            data: {
                prokerId: dto.prokerId,
                anggotaId: dto.anggotaId,
                judul: dto.judul,
                slug,
                konten: dto.konten,
                thumbnail: dto.thumbnail,
                status: dto.status,
                publishedAt: dto.status === 'PUBLISHED' ? new Date() : null,
            },
            include: {
                proker: { select: { id: true, nama: true } },
                anggota: { select: { id: true, nama: true } },
            },
        });

        return createResponse(postAcara, 'Post acara berhasil dibuat', 201);
    }

    async findAll(query: PaginationDto & { prokerId?: number; status?: string }) {
        const { page = 1, limit = 10, search, prokerId, status } = query;
        const skip = (page - 1) * limit;

        const where: any = {};

        if (search) {
            where.OR = [
                { judul: { contains: search, mode: 'insensitive' } },
                { konten: { contains: search, mode: 'insensitive' } },
            ];
        }

        if (prokerId) {
            where.prokerId = Number(prokerId);
        }

        if (status) {
            where.status = status;
        }

        const [data, total] = await Promise.all([
            this.prisma.postAcara.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    proker: { select: { id: true, nama: true } },
                    anggota: { select: { id: true, nama: true } },
                },
            }),
            this.prisma.postAcara.count({ where }),
        ]);

        return createPaginatedResponse(data, total, page, limit, 'Daftar Post Acara');
    }

    async findPublished(query: PaginationDto) {
        const { page = 1, limit = 10, search } = query;
        const skip = (page - 1) * limit;

        const where: any = { status: 'PUBLISHED' };

        if (search) {
            where.OR = [
                { judul: { contains: search, mode: 'insensitive' } },
                { konten: { contains: search, mode: 'insensitive' } },
            ];
        }

        const [data, total] = await Promise.all([
            this.prisma.postAcara.findMany({
                where,
                skip,
                take: limit,
                orderBy: { publishedAt: 'desc' },
                include: {
                    proker: { select: { id: true, nama: true } },
                    anggota: { select: { id: true, nama: true } },
                },
            }),
            this.prisma.postAcara.count({ where }),
        ]);

        return createPaginatedResponse(data, total, page, limit, 'Daftar Post Acara (Published)');
    }

    async findOne(id: number) {
        const postAcara = await this.prisma.postAcara.findUnique({
            where: { id },
            include: {
                proker: {
                    select: { id: true, nama: true, bidangBiro: { select: { id: true, nama: true, slug: true } } },
                },
                anggota: { select: { id: true, nama: true, jabatan: true, foto: true } },
            },
        });

        if (!postAcara) {
            throw new NotFoundException('Post acara tidak ditemukan');
        }

        return createResponse(postAcara, 'Detail Post Acara');
    }

    async findBySlug(slug: string) {
        const postAcara = await this.prisma.postAcara.findUnique({
            where: { slug },
            include: {
                proker: {
                    select: { id: true, nama: true, bidangBiro: { select: { id: true, nama: true, slug: true } } },
                },
                anggota: { select: { id: true, nama: true, jabatan: true, foto: true } },
            },
        });

        if (!postAcara) {
            throw new NotFoundException('Post acara tidak ditemukan');
        }

        return createResponse(postAcara, 'Detail Post Acara');
    }

    async update(id: number, dto: UpdatePostAcaraDto) {
        const existing = await this.prisma.postAcara.findUnique({ where: { id } });
        if (!existing) {
            throw new NotFoundException('Post acara tidak ditemukan');
        }

        const data: any = { ...dto };

        if (dto.judul) {
            let slug = generateSlug(dto.judul);
            const existingSlug = await this.prisma.postAcara.findFirst({
                where: { slug, NOT: { id } },
            });
            if (existingSlug) {
                slug = `${slug}-${Date.now()}`;
            }
            data.slug = slug;
        }

        // Set publishedAt when publishing
        if (dto.status === 'PUBLISHED' && existing.status !== 'PUBLISHED') {
            data.publishedAt = new Date();
        }

        const postAcara = await this.prisma.postAcara.update({
            where: { id },
            data,
            include: {
                proker: { select: { id: true, nama: true } },
                anggota: { select: { id: true, nama: true } },
            },
        });

        return createResponse(postAcara, 'Post acara berhasil diupdate');
    }

    async remove(id: number) {
        const exists = await this.prisma.postAcara.findUnique({ where: { id } });
        if (!exists) {
            throw new NotFoundException('Post acara tidak ditemukan');
        }

        await this.prisma.postAcara.delete({ where: { id } });

        return createResponse(null, 'Post acara berhasil dihapus');
    }
}
