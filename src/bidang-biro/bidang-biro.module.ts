import { Module } from '@nestjs/common';
import { BidangBiroService } from './bidang-biro.service.js';
import { BidangBiroController } from './bidang-biro.controller.js';

@Module({
    controllers: [BidangBiroController],
    providers: [BidangBiroService],
    exports: [BidangBiroService],
})
export class BidangBiroModule { }
