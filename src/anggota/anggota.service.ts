import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAnggotaDto, UpdateAnggotaDto } from './dto/anggota.dto.js';
import { createResponse, createPaginatedResponse } from '../common/helpers.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';

@Injectable()
export class AnggotaService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateAnggotaDto) {
        // Verify bidang_biro exists
        const bidangBiro = await this.prisma.bidangBiro.findUnique({
            where: { id: dto.bidangBiroId },
        });
        if (!bidangBiro) {
            throw new NotFoundException('Bidang/Biro tidak ditemukan');
        }

        const anggota = await this.prisma.anggota.create({
            data: {
                bidangBiroId: dto.bidangBiroId,
                nama: dto.nama,
                foto: dto.foto,
                jabatan: dto.jabatan,
                angkatan: dto.angkatan,
                linkedin: dto.linkedin,
            },
            include: { bidangBiro: true },
        });

        return createResponse(anggota, 'Anggota berhasil ditambahkan', 201);
    }

    async findAll(query: PaginationDto & { bidangBiroId?: number }) {
        const { page = 1, limit = 10, search, bidangBiroId } = query;
        const skip = (page - 1) * limit;

        const where: any = {};

        if (search) {
            where.OR = [
                { nama: { contains: search, mode: 'insensitive' } },
                { jabatan: { contains: search, mode: 'insensitive' } },
            ];
        }

        if (bidangBiroId) {
            where.bidangBiroId = Number(bidangBiroId);
        }

        const [data, total] = await Promise.all([
            this.prisma.anggota.findMany({
                where,
                skip,
                take: limit,
                orderBy: { createdAt: 'desc' },
                include: {
                    bidangBiro: { select: { id: true, nama: true, slug: true, tipe: true } },
                },
            }),
            this.prisma.anggota.count({ where }),
        ]);

        return createPaginatedResponse(data, total, page, limit, 'Daftar Anggota');
    }

    async findOne(id: number) {
        const anggota = await this.prisma.anggota.findUnique({
            where: { id },
            include: {
                bidangBiro: true,
                postAcara: { orderBy: { createdAt: 'desc' } },
            },
        });

        if (!anggota) {
            throw new NotFoundException('Anggota tidak ditemukan');
        }

        return createResponse(anggota, 'Detail Anggota');
    }

    async update(id: number, dto: UpdateAnggotaDto) {
        await this.ensureExists(id);

        if (dto.bidangBiroId) {
            const bidangBiro = await this.prisma.bidangBiro.findUnique({
                where: { id: dto.bidangBiroId },
            });
            if (!bidangBiro) {
                throw new NotFoundException('Bidang/Biro tidak ditemukan');
            }
        }

        const anggota = await this.prisma.anggota.update({
            where: { id },
            data: dto,
            include: { bidangBiro: true },
        });

        return createResponse(anggota, 'Anggota berhasil diupdate');
    }

    async remove(id: number) {
        await this.ensureExists(id);

        await this.prisma.anggota.delete({ where: { id } });

        return createResponse(null, 'Anggota berhasil dihapus');
    }

    private async ensureExists(id: number) {
        const exists = await this.prisma.anggota.findUnique({ where: { id } });
        if (!exists) {
            throw new NotFoundException('Anggota tidak ditemukan');
        }
    }
}
