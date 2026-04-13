import {
    Injectable,
    UnauthorizedException,
    ConflictException,
} from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto, RegisterDto } from './dto/auth.dto.js';

@Injectable()
export class AuthService {
    constructor(
        private prisma: PrismaService,
        private jwtService: JwtService,
    ) { }

    async register(dto: RegisterDto) {
        const existing = await this.prisma.admin.findUnique({
            where: { username: dto.username },
        });

        if (existing) {
            throw new ConflictException('Username sudah digunakan');
        }

        const hashedPassword = await bcrypt.hash(dto.password, 10);

        const admin = await this.prisma.admin.create({
            data: {
                username: dto.username,
                password: hashedPassword,
                nama: dto.nama,
            },
        });

        const { password: _, ...result } = admin;
        return result;
    }

    async login(dto: LoginDto) {
        const admin = await this.prisma.admin.findUnique({
            where: { username: dto.username },
        });

        if (!admin) {
            throw new UnauthorizedException('Username atau password salah');
        }

        const isPasswordValid = await bcrypt.compare(dto.password, admin.password);

        if (!isPasswordValid) {
            throw new UnauthorizedException('Username atau password salah');
        }

        const payload = {
            sub: admin.id,
            username: admin.username,
            role: admin.role,
        };

        return {
            access_token: this.jwtService.sign(payload),
            admin: {
                id: admin.id,
                username: admin.username,
                nama: admin.nama,
                role: admin.role,
            },
        };
    }

    async getProfile(adminId: number) {
        const admin = await this.prisma.admin.findUnique({
            where: { id: adminId },
        });

        if (!admin) {
            throw new UnauthorizedException('Admin tidak ditemukan');
        }

        const { password: _, ...result } = admin;
        return result;
    }
}
