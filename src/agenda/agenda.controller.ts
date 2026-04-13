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
import { AgendaService } from './agenda.service.js';
import { CreateAgendaDto, UpdateAgendaDto } from './dto/agenda.dto.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Agenda')
@Controller('api/agenda')
export class AgendaController {
    constructor(private readonly agendaService: AgendaService) { }

    // ==================== PUBLIC ENDPOINTS ====================

    @Get('upcoming')
    @ApiOperation({ summary: 'Ambil agenda mendatang (public)' })
    @ApiResponse({ status: 200, description: 'Daftar agenda mendatang' })
    findUpcoming(@Query() query: PaginationDto) {
        return this.agendaService.findUpcoming(query);
    }

    @Get()
    @ApiOperation({ summary: 'Ambil semua agenda (public)' })
    @ApiQuery({ name: 'prokerId', required: false, description: 'Filter berdasarkan proker ID' })
    @ApiQuery({ name: 'status', required: false, enum: ['UPCOMING', 'ONGOING', 'DONE', 'CANCELLED'], description: 'Filter berdasarkan status' })
    @ApiResponse({ status: 200, description: 'Daftar agenda dengan pagination' })
    findAll(
        @Query() query: PaginationDto,
        @Query('prokerId') prokerId?: number,
        @Query('status') status?: string,
    ) {
        return this.agendaService.findAll({ ...query, prokerId, status });
    }

    @Get(':id')
    @ApiOperation({ summary: 'Ambil detail agenda berdasarkan ID (public)' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Detail agenda' })
    @ApiResponse({ status: 404, description: 'Agenda tidak ditemukan' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.agendaService.findOne(id);
    }

    // ==================== ADMIN ENDPOINTS ====================

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Buat agenda baru' })
    @ApiResponse({ status: 201, description: 'Agenda berhasil dibuat' })
    create(@Body() dto: CreateAgendaDto) {
        return this.agendaService.create(dto);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Update agenda' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Agenda berhasil diupdate' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateAgendaDto,
    ) {
        return this.agendaService.update(id, dto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Hapus agenda' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Agenda berhasil dihapus' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.agendaService.remove(id);
    }
}
