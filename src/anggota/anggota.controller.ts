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
import { AnggotaService } from './anggota.service.js';
import { CreateAnggotaDto, UpdateAnggotaDto } from './dto/anggota.dto.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Anggota')
@Controller('api/anggota')
export class AnggotaController {
    constructor(private readonly anggotaService: AnggotaService) { }

    // ==================== PUBLIC ENDPOINTS ====================

    @Get()
    @ApiOperation({ summary: 'Ambil semua anggota (public)' })
    @ApiQuery({ name: 'bidangBiroId', required: false, description: 'Filter berdasarkan bidang/biro ID' })
    @ApiResponse({ status: 200, description: 'Daftar anggota dengan pagination' })
    findAll(
        @Query() query: PaginationDto,
        @Query('bidangBiroId') bidangBiroId?: number,
    ) {
        return this.anggotaService.findAll({ ...query, bidangBiroId });
    }

    @Get(':id')
    @ApiOperation({ summary: 'Ambil detail anggota berdasarkan ID (public)' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Detail anggota' })
    @ApiResponse({ status: 404, description: 'Anggota tidak ditemukan' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.anggotaService.findOne(id);
    }

    // ==================== ADMIN ENDPOINTS ====================

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Tambah anggota baru' })
    @ApiResponse({ status: 201, description: 'Anggota berhasil ditambahkan' })
    create(@Body() dto: CreateAnggotaDto) {
        return this.anggotaService.create(dto);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Update data anggota' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Anggota berhasil diupdate' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateAnggotaDto,
    ) {
        return this.anggotaService.update(id, dto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Hapus anggota' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Anggota berhasil dihapus' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.anggotaService.remove(id);
    }
}
