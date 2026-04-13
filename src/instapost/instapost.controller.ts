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
    ApiQuery,
} from '@nestjs/swagger';
import { InstapostService } from './instapost.service.js';
import { CreateInstapostDto, UpdateInstapostDto } from './dto/instapost.dto.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Instapost')
@Controller('api/instapost')
export class InstapostController {
    constructor(private readonly instapostService: InstapostService) { }

    // ==================== PUBLIC ENDPOINTS ====================

    @Get()
    @ApiOperation({ summary: 'Ambil semua instapost (public)' })
    @ApiQuery({ name: 'prokerId', required: false, description: 'Filter berdasarkan proker ID' })
    @ApiQuery({ name: 'category', required: false, enum: ['KEGIATAN', 'INFORMASI', 'PENGUMUMAN', 'PRESTASI', 'LAINNYA'], description: 'Filter berdasarkan kategori' })
    @ApiResponse({ status: 200, description: 'Daftar instapost dengan pagination' })
    findAll(
        @Query() query: PaginationDto,
        @Query('prokerId') prokerId?: number,
        @Query('category') category?: string,
    ) {
        return this.instapostService.findAll({ ...query, prokerId, category });
    }

    @Get(':id')
    @ApiOperation({ summary: 'Ambil detail instapost berdasarkan ID (public)' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Detail instapost' })
    @ApiResponse({ status: 404, description: 'Instapost tidak ditemukan' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.instapostService.findOne(id);
    }

    // ==================== ADMIN ENDPOINTS ====================

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Buat instapost baru' })
    @ApiResponse({ status: 201, description: 'Instapost berhasil dibuat' })
    create(@Body() dto: CreateInstapostDto) {
        return this.instapostService.create(dto);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Update instapost' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Instapost berhasil diupdate' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateInstapostDto,
    ) {
        return this.instapostService.update(id, dto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Hapus instapost' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Instapost berhasil dihapus' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.instapostService.remove(id);
    }
}
