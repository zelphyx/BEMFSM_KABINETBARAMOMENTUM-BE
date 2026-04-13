import {
    IsString,
    IsOptional,
    IsInt,
    IsDateString,
    IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

enum CategoryInstapost {
    KEGIATAN = 'KEGIATAN',
    INFORMASI = 'INFORMASI',
    PENGUMUMAN = 'PENGUMUMAN',
    PRESTASI = 'PRESTASI',
    LAINNYA = 'LAINNYA',
}

export class CreateInstapostDto {
    @ApiProperty({ example: 1, description: 'ID proker' })
    @Type(() => Number)
    @IsInt()
    prokerId: number;

    @ApiPropertyOptional({ example: 'Caption instagram post', description: 'Caption post' })
    @IsOptional()
    @IsString()
    caption?: string;

    @ApiProperty({ example: 'https://example.com/image.jpg', description: 'URL gambar' })
    @IsString()
    gambarUrl: string;

    @ApiPropertyOptional({ example: 'https://instagram.com/p/xxxx', description: 'Link ke post Instagram' })
    @IsOptional()
    @IsString()
    linkInstagram?: string;

    @ApiPropertyOptional({ enum: CategoryInstapost, default: 'LAINNYA', description: 'Kategori: KEGIATAN, INFORMASI, PENGUMUMAN, PRESTASI, LAINNYA' })
    @IsOptional()
    @IsEnum(CategoryInstapost)
    category?: CategoryInstapost;

    @ApiPropertyOptional({ example: '2024-03-15T09:00:00Z', description: 'Tanggal post (ISO 8601)' })
    @IsOptional()
    @IsDateString()
    tanggalPost?: string;
}

export class UpdateInstapostDto extends PartialType(CreateInstapostDto) { }
