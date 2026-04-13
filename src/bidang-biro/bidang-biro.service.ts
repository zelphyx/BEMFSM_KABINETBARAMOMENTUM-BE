import {
    Injectable,
    NotFoundException,
    ConflictException,
} from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateBidangBiroDto, UpdateBidangBiroDto } from './dto/bidang-biro.dto.js';
import { generateSlug, createResponse, createPaginatedResponse } from '../common/helpers.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';

@Injectable()
export class BidangBiroService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateBidangBiroDto) {
        const slug = generateSlug(dto.nama);

        const existing = await this.prisma.bidangBiro.findUnique({
            where: { slug },
        });

        if (existing) {
            throw new ConflictException('Bidang/Biro dengan nama tersebut sudah ada');
        }

        const bidangBiro = await this.prisma.bidangBiro.create({
            data: {
                nama: dto.nama,
                slug,
                deskripsi: dto.deskripsi,
                fotoCover: dto.fotoCover,
                tipe: dto.tipe,
            },
        });

        return createResponse(bidangBiro, 'Bidang/Biro berhasil dibuat', 201);
    }

    async findAll(query: PaginationDto) {
        const { page = 1, limit = 10, search } = query;
        const skip = (page - 1) * limit;

        const where = search
            ? {
                OR: [
                    { nama: { contains: search, mode: 'insensitive' as const } },
                    { deskripsi: { contains: search, mode: 'insensitive' as const } },
                ],
            }
            : {};

        const [data, total] = await Promise.all([
            this.prisma.bidangBiro.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    _count: {
                        select: { anggota: true, proker: true },
                    },
                },
            }),
            this.prisma.bidangBiro.count({ where }),
        ]);

        return createPaginatedResponse(data, total, page, limit, 'Daftar Bidang/Biro');
    }

    async findOne(id: number) {
        const bidangBiro = await this.prisma.bidangBiro.findUnique({
            where: { id },
            include: {
                anggota: { orderBy: { createdAt: 'desc' } },
                proker: { orderBy: { createdAt: 'desc' } },
                _count: {
                    select: { anggota: true, proker: true },
                },
            },
        });

        if (!bidangBiro) {
            throw new NotFoundException('Bidang/Biro tidak ditemukan');
        }

        return createResponse(bidangBiro, 'Detail Bidang/Biro');
    }

    async findBySlug(slug: string) {
        const bidangBiro = await this.prisma.bidangBiro.findUnique({
            where: { slug },
            include: {
                anggota: { orderBy: { createdAt: 'desc' } },
                proker: { orderBy: { createdAt: 'desc' } },
                _count: {
                    select: { anggota: true, proker: true },
                },
            },
        });

        if (!bidangBiro) {
            throw new NotFoundException('Bidang/Biro tidak ditemukan');
        }

        return createResponse(bidangBiro, 'Detail Bidang/Biro');
    }

    async update(id: number, dto: UpdateBidangBiroDto) {
        await this.ensureExists(id);

        const data: any = { ...dto };

        if (dto.nama) {
            data.slug = generateSlug(dto.nama);
            const existing = await this.prisma.bidangBiro.findFirst({
                where: { slug: data.slug, NOT: { id } },
            });
            if (existing) {
                throw new ConflictException('Bidang/Biro dengan nama tersebut sudah ada');
            }
        }

        const bidangBiro = await this.prisma.bidangBiro.update({
            where: { id },
            data,
        });

        return createResponse(bidangBiro, 'Bidang/Biro berhasil diupdate');
    }

    async remove(id: number) {
        await this.ensureExists(id);

        await this.prisma.bidangBiro.delete({ where: { id } });

        return createResponse(null, 'Bidang/Biro berhasil dihapus');
    }

    private async ensureExists(id: number) {
        const exists = await this.prisma.bidangBiro.findUnique({ where: { id } });
        if (!exists) {
            throw new NotFoundException('Bidang/Biro tidak ditemukan');
        }
    }
}
