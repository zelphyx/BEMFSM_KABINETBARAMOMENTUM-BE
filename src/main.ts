import { NestFactory } from '@nestjs/core';
import { ValidationPipe } from '@nestjs/common';
import { SwaggerModule, DocumentBuilder } from '@nestjs/swagger';
import { NestExpressApplication } from '@nestjs/platform-express';
import { join } from 'path';
import { AppModule } from './app.module.js';

async function bootstrap() {
  const app = await NestFactory.create<NestExpressApplication>(AppModule);

  // Enable CORS
  app.enableCors({
    origin: '*',
    methods: 'GET,HEAD,PUT,PATCH,POST,DELETE',
    credentials: true,
  });

  // Global validation pipe
  app.useGlobalPipes(
    new ValidationPipe({
      whitelist: true,
      transform: true,
      forbidNonWhitelisted: true,
      transformOptions: { enableImplicitConversion: true },
    }),
  );

  // Serve static files (uploads)
  app.useStaticAssets(join(process.cwd(), 'uploads'), {
    prefix: '/uploads/',
  });

  // Swagger API Documentation
  const config = new DocumentBuilder()
    .setTitle('BEM FSM API')
    .setDescription(
      `API Backend untuk Website BEM Fakultas Sains dan Matematika.
      
## Autentikasi
Gunakan endpoint \`/api/auth/login\` untuk mendapatkan JWT token.
Masukkan token di header: \`Authorization: Bearer <token>\`

## Endpoint Public
- GET endpoints untuk Bidang/Biro, Anggota, Proker, Agenda, Post Acara, dan Instapost

## Endpoint Admin (Butuh Auth)
- POST, PUT, DELETE endpoints membutuhkan JWT token`,
    )
    .setVersion('1.0')
    .addBearerAuth()
    .addTag('Auth', 'Autentikasi admin')
    .addTag('Bidang / Biro', 'Kelola data bidang dan biro')
    .addTag('Anggota', 'Kelola data anggota')
    .addTag('Program Kerja (Proker)', 'Kelola program kerja')
    .addTag('Post Acara', 'Kelola post/artikel acara')
    .addTag('Agenda', 'Kelola agenda kegiatan')
    .addTag('Instapost', 'Kelola post Instagram')
    .addTag('Upload', 'Upload file/gambar')
    .build();

  const document = SwaggerModule.createDocument(app, config);
  SwaggerModule.setup('api/docs', app, document, {
    swaggerOptions: {
      persistAuthorization: true,
    },
  });

  const port = process.env.PORT ?? 3000;
  await app.listen(port);

  console.log(`\n🚀 BEM FSM Backend running on: http://localhost:${port}`);
  console.log(`📚 API Documentation: http://localhost:${port}/api/docs`);
  console.log(`\n`);
}
bootstrap();
