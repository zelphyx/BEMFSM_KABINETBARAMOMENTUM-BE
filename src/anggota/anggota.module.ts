import { Module } from '@nestjs/common';
import { AnggotaService } from './anggota.service.js';
import { AnggotaController } from './anggota.controller.js';

@Module({
    controllers: [AnggotaController],
    providers: [AnggotaService],
    exports: [AnggotaService],
})
export class AnggotaModule { }
