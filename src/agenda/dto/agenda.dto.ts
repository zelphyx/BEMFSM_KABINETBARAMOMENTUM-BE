import {
    IsString,
    IsOptional,
    IsInt,
    IsEnum,
    IsDateString,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty, ApiPropertyOptional, PartialType } from '@nestjs/swagger';

enum StatusAgenda {
    UPCOMING = 'UPCOMING',
    ONGOING = 'ONGOING',
    DONE = 'DONE',
    CANCELLED = 'CANCELLED',
}

export class CreateAgendaDto {
    @ApiProperty({ example: 1, description: 'ID proker' })
    @Type(() => Number)
    @IsInt()
    prokerId: number;

    @ApiProperty({ example: 'Rapat Panitia', description: 'Judul agenda' })
    @IsString()
    judul: string;

    @ApiPropertyOptional({ example: 'Pembahasan persiapan acara', description: 'Deskripsi agenda' })
    @IsOptional()
    @IsString()
    deskripsi?: string;

    @ApiProperty({ example: '2024-03-15T09:00:00Z', description: 'Waktu mulai (ISO 8601)' })
    @IsDateString()
    waktuMulai: string;

    @ApiProperty({ example: '2024-03-15T12:00:00Z', description: 'Waktu selesai (ISO 8601)' })
    @IsDateString()
    waktuSelesai: string;

    @ApiPropertyOptional({ example: 'Aula FSM Undip', description: 'Lokasi acara' })
    @IsOptional()
    @IsString()
    lokasi?: string;

    @ApiPropertyOptional({ enum: StatusAgenda, default: 'UPCOMING', description: 'Status agenda' })
    @IsOptional()
    @IsEnum(StatusAgenda)
    status?: StatusAgenda;
}

export class UpdateAgendaDto extends PartialType(CreateAgendaDto) { }
