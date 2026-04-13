import { IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginDto {
    @ApiProperty({ example: 'admin', description: 'Username admin' })
    @IsString()
    username: string;

    @ApiProperty({ example: 'password123', description: 'Password admin' })
    @IsString()
    @MinLength(6)
    password: string;
}

export class RegisterDto {
    @ApiProperty({ example: 'admin', description: 'Username admin' })
    @IsString()
    username: string;

    @ApiProperty({ example: 'password123', description: 'Password admin' })
    @IsString()
    @MinLength(6)
    password: string;

    @ApiProperty({ example: 'Admin BEM', description: 'Nama lengkap admin' })
    @IsString()
    nama: string;
}
