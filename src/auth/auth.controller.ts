import {
    Controller,
    Post,
    Body,
    Get,
    UseGuards,
    Request,
} from '@nestjs/common';
import {
    ApiTags,
    ApiOperation,
    ApiResponse,
    ApiBearerAuth,
} from '@nestjs/swagger';
import { AuthService } from './auth.service.js';
import { LoginDto, RegisterDto } from './dto/auth.dto.js';
import { JwtAuthGuard } from './guards/jwt-auth.guard.js';

@ApiTags('Auth')
@Controller('api/auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @Post('register')
    @ApiOperation({ summary: 'Register admin baru' })
    @ApiResponse({ status: 201, description: 'Admin berhasil didaftarkan' })
    @ApiResponse({ status: 409, description: 'Username sudah digunakan' })
    register(@Body() dto: RegisterDto) {
        return this.authService.register(dto);
    }

    @Post('login')
    @ApiOperation({ summary: 'Login admin' })
    @ApiResponse({ status: 200, description: 'Login berhasil, mengembalikan JWT token' })
    @ApiResponse({ status: 401, description: 'Username atau password salah' })
    login(@Body() dto: LoginDto) {
        return this.authService.login(dto);
    }

    @Get('profile')
    @UseGuards(JwtAuthGuard)
    @ApiBearerAuth()
    @ApiOperation({ summary: 'Get profil admin yang sedang login' })
    @ApiResponse({ status: 200, description: 'Data profil admin' })
    @ApiResponse({ status: 401, description: 'Unauthorized' })
    getProfile(@Request() req: any) {
        return this.authService.getProfile(req.user.id);
    }
}
