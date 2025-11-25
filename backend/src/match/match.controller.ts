import { Controller, Get, Query } from '@nestjs/common';
import { MatchService } from './match.service';

@Controller('match')
export class MatchController {
    constructor(private readonly matchService: MatchService) { }

    @Get('summary')
    async getSummary(@Query('matchId') matchId?: string) {
        return this.matchService.getSummary(matchId);
    }

    @Get('top-performers')
    async getTopPerformers(@Query('matchId') matchId?: string) {
        return this.matchService.getTopPerformers(matchId);
    }
}

