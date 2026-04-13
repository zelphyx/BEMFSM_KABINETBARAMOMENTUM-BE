import {
    IsString,
    IsOptional,
    IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

export class CreateAnggotaDto {
    @ApiProperty({ example: 1, description: 'ID bidang/biro' })
    @Type(() => Number)
    @IsInt()
    bidangBiroId: number;

    @ApiProperty({ example: 'John Doe', description: 'Nama anggota' })
    @IsString()
    nama: string;

    @ApiPropertyOptional({ description: 'URL foto anggota' })
    @IsOptional()
    @IsString()
    foto?: string;

    @ApiPropertyOptional({ example: 'Ketua', description: 'Jabatan anggota' })
    @IsOptional()
    @IsString()
    jabatan?: string;

    @ApiPropertyOptional({ example: '2023', description: 'Angkatan' })
    @IsOptional()
    @IsString()
    angkatan?: string;

    @ApiPropertyOptional({ example: 'https://linkedin.com/in/johndoe', description: 'Link LinkedIn' })
    @IsOptional()
    @IsString()
    linkedin?: string;
}

export class UpdateAnggotaDto extends PartialType(CreateAnggotaDto) { }
