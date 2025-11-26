import { Controller, Get, Query, Param } from '@nestjs/common';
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

    @Get('live')
    async getLiveMatches() {
        return this.matchService.getLiveMatches();
    }

    @Get('upcoming')
    async getUpcomingMatches() {
        return this.matchService.getUpcomingMatches();
    }

    @Get('history')
    async getMatchHistory(@Query('limit') limit?: string) {
        const limitNum = limit ? parseInt(limit, 10) : 10;
        return this.matchService.getMatchHistory(limitNum);
    }

    @Get(':matchId/details')
    async getMatchDetails(@Param('matchId') matchId: string) {
        return this.matchService.getMatchDetails(matchId);
    }

    @Get(':matchId/timeline')
    async getMatchTimeline(@Param('matchId') matchId: string) {
        return this.matchService.getMatchTimeline(matchId);
    }
}

