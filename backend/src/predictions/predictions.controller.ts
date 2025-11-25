import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { PredictionsService } from './predictions.service';

@Controller('predictions')
export class PredictionsController {
    constructor(private readonly predictionsService: PredictionsService) { }

    @Get(':matchId')
    async getPredictionsByMatchId(@Param('matchId') matchId: string) {
        return this.predictionsService.getPredictionsByMatchId(matchId);
    }

    @Post()
    async createPrediction(@Body() data: { matchId: string; winningTeam: string; probability: number }) {
        return this.predictionsService.createPrediction(data);
    }

    @Get()
    async getRecentPredictions() {
        return this.predictionsService.getRecentPredictions();
    }
}
