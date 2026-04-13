import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateInstapostDto, UpdateInstapostDto } from './dto/instapost.dto.js';
import { createResponse, createPaginatedResponse } from '../common/helpers.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';

@Injectable()
export class InstapostService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateInstapostDto) {
        const proker = await this.prisma.proker.findUnique({
            where: { id: dto.prokerId },
        });
        if (!proker) {
            throw new NotFoundException('Proker tidak ditemukan');
        }

        const instapost = await this.prisma.instapost.create({
            data: {
                prokerId: dto.prokerId,
                caption: dto.caption,
                gambarUrl: dto.gambarUrl,
                linkInstagram: dto.linkInstagram,
                category: dto.category,
                tanggalPost: dto.tanggalPost ? new Date(dto.tanggalPost) : null,
            },
            include: {
                proker: { select: { id: true, nama: true } },
            },
        });

        return createResponse(instapost, 'Instapost berhasil dibuat', 201);
    }

    async findAll(query: PaginationDto & { prokerId?: number; category?: string }) {
        const { page = 1, limit = 10, search, prokerId, category } = query;
        const skip = (page - 1) * limit;

        const where: any = {};

        if (search) {
            where.caption = { contains: search, mode: 'insensitive' };
        }

        if (prokerId) {
            where.prokerId = Number(prokerId);
        }

        if (category) {
            where.category = category;
        }

        const [data, total] = await Promise.all([
            this.prisma.instapost.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    proker: { select: { id: true, nama: true } },
                },
            }),
            this.prisma.instapost.count({ where }),
        ]);

        return createPaginatedResponse(data, total, page, limit, 'Daftar Instapost');
    }

    async findOne(id: number) {
        const instapost = await this.prisma.instapost.findUnique({
            where: { id },
            include: {
                proker: {
                    select: {
                        id: true,
                        nama: true,
                        bidangBiro: { select: { id: true, nama: true, slug: true } },
                    },
                },
            },
        });

        if (!instapost) {
            throw new NotFoundException('Instapost tidak ditemukan');
        }

        return createResponse(instapost, 'Detail Instapost');
    }

    async update(id: number, dto: UpdateInstapostDto) {
        const exists = await this.prisma.instapost.findUnique({ where: { id } });
        if (!exists) {
            throw new NotFoundException('Instapost tidak ditemukan');
        }

        const data: any = { ...dto };
        if (dto.tanggalPost) data.tanggalPost = new Date(dto.tanggalPost);

        const instapost = await this.prisma.instapost.update({
            where: { id },
            data,
            include: {
                proker: { select: { id: true, nama: true } },
            },
        });

        return createResponse(instapost, 'Instapost berhasil diupdate');
    }

    async remove(id: number) {
        const exists = await this.prisma.instapost.findUnique({ where: { id } });
        if (!exists) {
            throw new NotFoundException('Instapost tidak ditemukan');
        }

        await this.prisma.instapost.delete({ where: { id } });

        return createResponse(null, 'Instapost berhasil dihapus');
    }
}
