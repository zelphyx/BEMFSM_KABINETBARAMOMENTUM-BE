import { Module } from '@nestjs/common';
import { PostAcaraService } from './post-acara.service.js';
import { PostAcaraController } from './post-acara.controller.js';

@Module({
    controllers: [PostAcaraController],
    providers: [PostAcaraService],
    exports: [PostAcaraService],
})
export class PostAcaraModule { }
