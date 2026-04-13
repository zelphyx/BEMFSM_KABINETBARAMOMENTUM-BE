import {
    Controller,
    Post,
    UseInterceptors,
    UploadedFile,
    UseGuards,
    BadRequestException,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
    ApiConsumes,
    ApiBody,
} from '@nestjs/swagger';
import { FileInterceptor } from '@nestjs/platform-express';
import { diskStorage } from 'multer';
import { extname } from 'path';
import { v4 as uuidv4 } from 'uuid';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard.js';
import { createResponse } from '../common/helpers.js';

@ApiTags('Upload')
@Controller('api/upload')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class UploadController {
    @Post('image')
    @ApiOperation({ summary: '[Admin] Upload gambar' })
    @ApiConsumes('multipart/form-data')
    @ApiBody({
        schema: {
            type: 'object',
            properties: {
                file: {
                    type: 'string',
                    format: 'binary',
                    description: 'File gambar (jpg, jpeg, png, gif, webp). Maks 5MB',
                },
            },
        },
    })
    @ApiResponse({ status: 201, description: 'Gambar berhasil diupload, mengembalikan URL' })
    @ApiResponse({ status: 400, description: 'File tidak valid' })
    @UseInterceptors(
        FileInterceptor('file', {
            storage: diskStorage({
                destination: './uploads',
                filename: (_req, file, cb) => {
                    const uniqueName = `${uuidv4()}${extname(file.originalname)}`;
                    cb(null, uniqueName);
                },
            }),
            limits: { fileSize: 5 * 1024 * 1024 }, // 5MB
            fileFilter: (_req, file, cb) => {
                const allowedTypes = /\.(jpg|jpeg|png|gif|webp)$/i;
                if (!allowedTypes.test(extname(file.originalname))) {
                    return cb(
                        new BadRequestException('Hanya file gambar (jpg, jpeg, png, gif, webp) yang diizinkan'),
                        false,
                    );
                }
                cb(null, true);
            },
        }),
    )
    uploadImage(@UploadedFile() file: Express.Multer.File) {
        if (!file) {
            throw new BadRequestException('File tidak ditemukan');
        }

        const url = `/uploads/${file.filename}`;

        return createResponse(
            { url, filename: file.filename, size: file.size },
            'Gambar berhasil diupload',
            201,
        );
    }
}
