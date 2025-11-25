import { Controller, Get, Post } from '@nestjs/common';
import { MockDataService } from './mockdata.service';

@Controller('mockdata')
export class MockDataController {
    constructor(private readonly mockDataService: MockDataService) { }

    @Post('generate')
    async generateEvents() {
        return this.mockDataService.generateEvents();
    }

    @Get('events')
    async getEvents() {
        return this.mockDataService.getEvents();
    }
}
