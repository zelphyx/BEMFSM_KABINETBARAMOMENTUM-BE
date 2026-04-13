import { Module } from '@nestjs/common';
import { ProkerService } from './proker.service.js';
import { ProkerController } from './proker.controller.js';

@Module({
    controllers: [ProkerController],
    providers: [ProkerService],
    exports: [ProkerService],
})
export class ProkerModule { }
