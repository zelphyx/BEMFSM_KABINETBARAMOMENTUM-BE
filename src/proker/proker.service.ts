import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateProkerDto, UpdateProkerDto } from './dto/proker.dto.js';
import { createResponse, createPaginatedResponse } from '../common/helpers.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';

@Injectable()
export class ProkerService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateProkerDto) {
        const bidangBiro = await this.prisma.bidangBiro.findUnique({
            where: { id: dto.bidangBiroId },
        });
        if (!bidangBiro) {
            throw new NotFoundException('Bidang/Biro tidak ditemukan');
        }

        const proker = await this.prisma.proker.create({
            data: {
                bidangBiroId: dto.bidangBiroId,
                nama: dto.nama,
                deskripsi: dto.deskripsi,
                tanggalMulai: dto.tanggalMulai ? new Date(dto.tanggalMulai) : null,
                tanggalSelesai: dto.tanggalSelesai ? new Date(dto.tanggalSelesai) : null,
                status: dto.status,
                foto: dto.foto,
            },
            include: { bidangBiro: true },
        });

        return createResponse(proker, 'Proker berhasil dibuat', 201);
    }

    async findAll(query: PaginationDto & { bidangBiroId?: number; status?: string }) {
        const { page = 1, limit = 10, search, bidangBiroId, status } = query;
        const skip = (page - 1) * limit;

        const where: any = {};

        if (search) {
            where.OR = [
                { nama: { contains: search, mode: 'insensitive' } },
                { deskripsi: { contains: search, mode: 'insensitive' } },
            ];
        }

        if (bidangBiroId) {
            where.bidangBiroId = Number(bidangBiroId);
        }

        if (status) {
            where.status = status;
        }

        const [data, total] = await Promise.all([
            this.prisma.proker.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    bidangBiro: { select: { id: true, nama: true, slug: true, tipe: true } },
                    _count: {
                        select: { postAcara: true, agenda: true, instapost: true },
                    },
                },
            }),
            this.prisma.proker.count({ where }),
        ]);

        return createPaginatedResponse(data, total, page, limit, 'Daftar Proker');
    }

    async findOne(id: number) {
        const proker = await this.prisma.proker.findUnique({
            where: { id },
            include: {
                bidangBiro: true,
                postAcara: { orderBy: { createdAt: 'desc' } },
                agenda: { orderBy: { waktuMulai: 'asc' } },
                instapost: { orderBy: { createdAt: 'desc' } },
                _count: {
                    select: { postAcara: true, agenda: true, instapost: true },
                },
            },
        });

        if (!proker) {
            throw new NotFoundException('Proker tidak ditemukan');
        }

        return createResponse(proker, 'Detail Proker');
    }

    async update(id: number, dto: UpdateProkerDto) {
        await this.ensureExists(id);

        if (dto.bidangBiroId) {
            const bidangBiro = await this.prisma.bidangBiro.findUnique({
                where: { id: dto.bidangBiroId },
            });
            if (!bidangBiro) {
                throw new NotFoundException('Bidang/Biro tidak ditemukan');
            }
        }

        const data: any = { ...dto };
        if (dto.tanggalMulai) data.tanggalMulai = new Date(dto.tanggalMulai);
        if (dto.tanggalSelesai) data.tanggalSelesai = new Date(dto.tanggalSelesai);

        const proker = await this.prisma.proker.update({
            where: { id },
            data,
            include: { bidangBiro: true },
        });

        return createResponse(proker, 'Proker berhasil diupdate');
    }

    async remove(id: number) {
        await this.ensureExists(id);

        await this.prisma.proker.delete({ where: { id } });

        return createResponse(null, 'Proker berhasil dihapus');
    }

    private async ensureExists(id: number) {
        const exists = await this.prisma.proker.findUnique({ where: { id } });
        if (!exists) {
            throw new NotFoundException('Proker tidak ditemukan');
        }
    }
}
