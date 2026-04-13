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
import { PostAcaraService } from './post-acara.service.js';
import { CreatePostAcaraDto, UpdatePostAcaraDto } from './dto/post-acara.dto.js';
import { PaginationDto } from '../common/dto/pagination.dto.js';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';

@ApiTags('Post Acara')
@Controller('api/post-acara')
export class PostAcaraController {
    constructor(private readonly postAcaraService: PostAcaraService) { }

    // ==================== PUBLIC ENDPOINTS ====================

    @Get('published')
    @ApiOperation({ summary: 'Ambil semua post acara yang sudah dipublish (public)' })
    @ApiResponse({ status: 200, description: 'Daftar post acara published' })
    findPublished(@Query() query: PaginationDto) {
        return this.postAcaraService.findPublished(query);
    }

    @Get('slug/:slug')
    @ApiOperation({ summary: 'Ambil detail post acara berdasarkan slug (public)' })
    @ApiParam({ name: 'slug', example: 'seminar-ai-dan-masa-depan' })
    @ApiResponse({ status: 200, description: 'Detail post acara' })
    @ApiResponse({ status: 404, description: 'Post acara tidak ditemukan' })
    findBySlug(@Param('slug') slug: string) {
        return this.postAcaraService.findBySlug(slug);
    }

    @Get(':id')
    @ApiOperation({ summary: 'Ambil detail post acara berdasarkan ID (public)' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Detail post acara' })
    @ApiResponse({ status: 404, description: 'Post acara tidak ditemukan' })
    findOne(@Param('id', ParseIntPipe) id: number) {
        return this.postAcaraService.findOne(id);
    }

    // ==================== ADMIN ENDPOINTS ====================

    @Get()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Ambil semua post acara (termasuk draft)' })
    @ApiQuery({ name: 'prokerId', required: false, description: 'Filter berdasarkan proker ID' })
    @ApiQuery({ name: 'status', required: false, enum: ['DRAFT', 'PUBLISHED'], description: 'Filter berdasarkan status' })
    @ApiResponse({ status: 200, description: 'Daftar semua post acara' })
    findAll(
        @Query() query: PaginationDto,
        @Query('prokerId') prokerId?: number,
        @Query('status') status?: string,
    ) {
        return this.postAcaraService.findAll({ ...query, prokerId, status });
    }

    @Post()
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Buat post acara baru' })
    @ApiResponse({ status: 201, description: 'Post acara berhasil dibuat' })
    create(@Body() dto: CreatePostAcaraDto) {
        return this.postAcaraService.create(dto);
    }

    @Put(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Update post acara' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Post acara berhasil diupdate' })
    update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdatePostAcaraDto,
    ) {
        return this.postAcaraService.update(id, dto);
    }

    @Delete(':id')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: '[Admin] Hapus post acara' })
    @ApiParam({ name: 'id', example: 1 })
    @ApiResponse({ status: 200, description: 'Post acara berhasil dihapus' })
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.postAcaraService.remove(id);
    }
}
