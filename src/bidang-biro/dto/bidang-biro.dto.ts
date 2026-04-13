import {
    IsString,
    IsOptional,
    IsEnum,
} from 'class-validator';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

enum TipeBidangBiro {
    BIDANG = 'BIDANG',
    BIRO = 'BIRO',
}

export class CreateBidangBiroDto {
    @ApiProperty({ example: 'Bidang Akademik', description: 'Nama bidang/biro' })
    @IsString()
    nama: string;

    @ApiPropertyOptional({ example: 'Deskripsi bidang akademik', description: 'Deskripsi bidang/biro' })
    @IsOptional()
    @IsString()
    deskripsi?: string;

    @ApiPropertyOptional({ description: 'URL foto cover' })
    @IsOptional()
    @IsString()
    fotoCover?: string;

    @ApiProperty({ enum: TipeBidangBiro, example: 'BIDANG', description: 'Tipe: BIDANG atau BIRO' })
    @IsEnum(TipeBidangBiro)
    tipe: TipeBidangBiro;
}

export class UpdateBidangBiroDto extends PartialType(CreateBidangBiroDto) { }
