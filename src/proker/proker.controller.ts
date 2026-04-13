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
import { ProkerService } from './proker.service.js';
import { CreateProkerDto, UpdateProkerDto } from './dto/proker.dto.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Program Kerja (Proker)')
@Controller('api/proker')
export class ProkerController {
    constructor(private readonly prokerService: ProkerService) { }

    // ==================== PUBLIC ENDPOINTS ====================

    @Get()
    @ApiOperation({ summary: 'Ambil semua proker (public)' })
    @ApiQuery({ name: 'bidangBiroId', required: false, description: 'Filter berdasarkan bidang/biro ID' })
    @ApiQuery({ name: 'status', required: false, enum: ['BELUM_MULAI', 'BERJALAN', 'SELESAI'], description: 'Filter berdasarkan status' })
    @ApiResponse({ status: 200, description: 'Daftar proker dengan pagination' })
    findAll(
        @Query() query: PaginationDto,
        @Query('bidangBiroId') bidangBiroId?: number,
        @Query('status') status?: string,
    ) {
        return this.prokerService.findAll({ ...query, bidangBiroId, status });
    }

    @Get(':id')
    @ApiOperation({ summary: 'Ambil detail proker berdasarkan ID (public)' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Detail proker beserta post acara, agenda, dan instapost' })
    @ApiResponse({ status: 404, description: 'Proker tidak ditemukan' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.prokerService.findOne(id);
    }

    // ==================== ADMIN ENDPOINTS ====================

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Buat proker baru' })
    @ApiResponse({ status: 201, description: 'Proker berhasil dibuat' })
    create(@Body() dto: CreateProkerDto) {
        return this.prokerService.create(dto);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Update proker' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Proker berhasil diupdate' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateProkerDto,
    ) {
        return this.prokerService.update(id, dto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Hapus proker' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Proker berhasil dihapus' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.prokerService.remove(id);
    }
}
