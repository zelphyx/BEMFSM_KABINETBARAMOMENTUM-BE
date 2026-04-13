import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { CreateAgendaDto, UpdateAgendaDto } from './dto/agenda.dto.js';
import { createResponse, createPaginatedResponse } from '../common/helpers.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';

@Injectable()
export class AgendaService {
    constructor(private prisma: PrismaService) { }

    async create(dto: CreateAgendaDto) {
        const proker = await this.prisma.proker.findUnique({
            where: { id: dto.prokerId },
        });
        if (!proker) {
            throw new NotFoundException('Proker tidak ditemukan');
        }

        const agenda = await this.prisma.agenda.create({
            data: {
                prokerId: dto.prokerId,
                judul: dto.judul,
                deskripsi: dto.deskripsi,
                waktuMulai: new Date(dto.waktuMulai),
                waktuSelesai: new Date(dto.waktuSelesai),
                lokasi: dto.lokasi,
                status: dto.status,
            },
            include: {
                proker: { select: { id: true, nama: true } },
            },
        });

        return createResponse(agenda, 'Agenda berhasil dibuat', 201);
    }

    async findAll(query: PaginationDto & { prokerId?: number; status?: string }) {
        const { page = 1, limit = 10, search, prokerId, status } = query;
        const skip = (page - 1) * limit;

        const where: any = {};

        if (search) {
            where.OR = [
                { judul: { contains: search, mode: 'insensitive' } },
                { deskripsi: { contains: search, mode: 'insensitive' } },
                { lokasi: { contains: search, mode: 'insensitive' } },
            ];
        }

        if (prokerId) {
            where.prokerId = Number(prokerId);
        }

        if (status) {
            where.status = status;
        }

        const [data, total] = await Promise.all([
            this.prisma.agenda.findMany({
                where,
                skip,
                take: limit,
                orderBy: { waktuMulai: 'asc' },
                include: {
                    proker: { select: { id: true, nama: true } },
                },
            }),
            this.prisma.agenda.count({ where }),
        ]);

        return createPaginatedResponse(data, total, page, limit, 'Daftar Agenda');
    }

    async findUpcoming(query: PaginationDto) {
        const { page = 1, limit = 10 } = query;
        const skip = (page - 1) * limit;

        const where = {
            waktuMulai: { gte: new Date() },
            status: { in: ['UPCOMING' as const, 'ONGOING' as const] },
        };

        const [data, total] = await Promise.all([
            this.prisma.agenda.findMany({
                where,
                skip,
                take: limit,
                orderBy: { waktuMulai: 'asc' },
                include: {
                    proker: { select: { id: true, nama: true } },
                },
            }),
            this.prisma.agenda.count({ where }),
        ]);

        return createPaginatedResponse(data, total, page, limit, 'Daftar Agenda Mendatang');
    }

    async findOne(id: number) {
        const agenda = await this.prisma.agenda.findUnique({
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

        if (!agenda) {
            throw new NotFoundException('Agenda tidak ditemukan');
        }

        return createResponse(agenda, 'Detail Agenda');
    }

    async update(id: number, dto: UpdateAgendaDto) {
        const exists = await this.prisma.agenda.findUnique({ where: { id } });
        if (!exists) {
            throw new NotFoundException('Agenda tidak ditemukan');
        }

        const data: any = { ...dto };
        if (dto.waktuMulai) data.waktuMulai = new Date(dto.waktuMulai);
        if (dto.waktuSelesai) data.waktuSelesai = new Date(dto.waktuSelesai);

        const agenda = await this.prisma.agenda.update({
            where: { id },
            data,
            include: {
                proker: { select: { id: true, nama: true } },
            },
        });

        return createResponse(agenda, 'Agenda berhasil diupdate');
    }

    async remove(id: number) {
        const exists = await this.prisma.agenda.findUnique({ where: { id } });
        if (!exists) {
            throw new NotFoundException('Agenda tidak ditemukan');
        }

        await this.prisma.agenda.delete({ where: { id } });

        return createResponse(null, 'Agenda berhasil dihapus');
    }
}
