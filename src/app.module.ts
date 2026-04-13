import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { PrismaModule } from './prisma/prisma.module.js';
import { AuthModule } from './auth/auth.module.js';
import { BidangBiroModule } from './bidang-biro/bidang-biro.module.js';
import { AnggotaModule } from './anggota/anggota.module.js';
import { ProkerModule } from './proker/proker.module.js';
import { PostAcaraModule } from './post-acara/post-acara.module.js';
import { AgendaModule } from './agenda/agenda.module.js';
import { InstapostModule } from './instapost/instapost.module.js';
import { UploadModule } from './upload/upload.module.js';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    AuthModule,
    BidangBiroModule,
    AnggotaModule,
    ProkerModule,
    PostAcaraModule,
    AgendaModule,
    InstapostModule,
    UploadModule,
  ],
})
export class AppModule { }
