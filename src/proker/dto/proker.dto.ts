import {
    IsString,
    IsOptional,
    IsInt,
    IsEnum,
    IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

enum StatusProker {
    BELUM_MULAI = 'BELUM_MULAI',
    BERJALAN = 'BERJALAN',
    SELESAI = 'SELESAI',
}

export class CreateProkerDto {
    @ApiProperty({ example: 1, description: 'ID bidang/biro' })
    @Type(() => Number)
    @IsInt()
    bidangBiroId: number;

    @ApiProperty({ example: 'Seminar Nasional', description: 'Nama program kerja' })
    @IsString()
    nama: string;

    @ApiPropertyOptional({ example: 'Deskripsi proker', description: 'Deskripsi program kerja' })
    @IsOptional()
    @IsString()
    deskripsi?: string;

    @ApiPropertyOptional({ example: '2024-01-15', description: 'Tanggal mulai (YYYY-MM-DD)' })
    @IsOptional()
    @IsDateString()
    tanggalMulai?: string;

    @ApiPropertyOptional({ example: '2024-02-15', description: 'Tanggal selesai (YYYY-MM-DD)' })
    @IsOptional()
    @IsDateString()
    tanggalSelesai?: string;

    @ApiPropertyOptional({ enum: StatusProker, default: 'BELUM_MULAI', description: 'Status proker' })
    @IsOptional()
    @IsEnum(StatusProker)
    status?: StatusProker;

    @ApiPropertyOptional({ description: 'URL foto proker' })
    @IsOptional()
    @IsString()
    foto?: string;
}

export class UpdateProkerDto extends PartialType(CreateProkerDto) { }
