import { Module } from '@nestjs/common';
import { InstapostService } from './instapost.service.js';
import { InstapostController } from './instapost.controller.js';

@Module({
    controllers: [InstapostController],
    providers: [InstapostService],
    exports: [InstapostService],
})
export class InstapostModule { }
