/* eslint-disable prettier/prettier */
import {
    Controller,
    Get,
    Post,
    Put,
    Delete,
    Body,
    Param,
    Query,
    ParseIntPipe,
    UseGuards,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiParam,
} from '@nestjs/swagger';
import { BidangBiroService } from './bidang-biro.service.js';
import { CreateBidangBiroDto, UpdateBidangBiroDto } from './dto/bidang-biro.dto.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Bidang / Biro')
@Controller('api/bidang-biro')
export class BidangBiroController {
    constructor(private readonly bidangBiroService: BidangBiroService) { }

    // ==================== PUBLIC ENDPOINTS ====================

    @Get()
    @ApiOperation({ summary: 'Ambil semua bidang/biro (public)' })
    @ApiResponse({ status: 200, description: 'Daftar bidang/biro dengan pagination' })
    findAll(@Query() query: PaginationDto) {
        return this.bidangBiroService.findAll(query);
    }

    @Get('slug/:slug')
    @ApiOperation({ summary: 'Ambil detail bidang/biro berdasarkan slug (public)' })
    @ApiParam({ name: 'slug', example: 'bidang-akademik' })
    @ApiResponse({ status: 200, description: 'Detail bidang/biro beserta anggota dan proker' })
    @ApiResponse({ status: 404, description: 'Bidang/Biro tidak ditemukan' })
    findBySlug(@Param('slug') slug: string) {
        return this.bidangBiroService.findBySlug(slug);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Ambil detail bidang/biro berdasarkan ID (public)' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Detail bidang/biro beserta anggota dan proker' })
    @ApiResponse({ status: 404, description: 'Bidang/Biro tidak ditemukan' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.bidangBiroService.findOne(id);
    }

    // ==================== ADMIN ENDPOINTS ====================

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Buat bidang/biro baru' })
    @ApiResponse({ status: 201, description: 'Bidang/Biro berhasil dibuat' })
    @ApiResponse({ status: 409, description: 'Nama sudah digunakan' })
    create(@Body() dto: CreateBidangBiroDto) {
        return this.bidangBiroService.create(dto);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Update bidang/biro' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Bidang/Biro berhasil diupdate' })
    @ApiResponse({ status: 404, description: 'Bidang/Biro tidak ditemukan' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateBidangBiroDto,
    ) {
        return this.bidangBiroService.update(id, dto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Hapus bidang/biro' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Bidang/Biro berhasil dihapus' })
    @ApiResponse({ status: 404, description: 'Bidang/Biro tidak ditemukan' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.bidangBiroService.remove(id);
    }
}
