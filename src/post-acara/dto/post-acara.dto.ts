import {
    IsString,
    IsOptional,
    IsInt,
    IsEnum,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

enum StatusPostAcara {
    DRAFT = 'DRAFT',
    PUBLISHED = 'PUBLISHED',
}

export class CreatePostAcaraDto {
    @ApiProperty({ example: 1, description: 'ID proker' })
    @Type(() => Number)
    @IsInt()
    prokerId: number;

    @ApiProperty({ example: 1, description: 'ID anggota (penulis)' })
    @Type(() => Number)
    @IsInt()
    anggotaId: number;

    @ApiProperty({ example: 'Seminar AI dan Masa Depan', description: 'Judul post' })
    @IsString()
    judul: string;

    @ApiPropertyOptional({ example: '<p>Konten post acara...</p>', description: 'Konten artikel (HTML/Markdown)' })
    @IsOptional()
    @IsString()
    konten?: string;

    @ApiPropertyOptional({ description: 'URL thumbnail' })
    @IsOptional()
    @IsString()
    thumbnail?: string;

    @ApiPropertyOptional({ enum: StatusPostAcara, default: 'DRAFT', description: 'Status post' })
    @IsOptional()
    @IsEnum(StatusPostAcara)
    status?: StatusPostAcara;
}

export class UpdatePostAcaraDto extends PartialType(CreatePostAcaraDto) { }
