import { Injectable } from '@nestjs/common';
import { PredictionsRepository } from './predictions.repository';

@Injectable()
export class PredictionsService {
    constructor(private readonly predictionsRepository: PredictionsRepository) { }

    async getPredictionsByMatchId(matchId: string) {
        const predictions = await this.predictionsRepository.findByMatchId(matchId);

        // If no predictions exist, return mock data
        if (predictions.length === 0) {
            return {
                matchId,
                winningTeam: 'Australia',
                probability: 0.75,
                factors: ['Batting Depth', 'Home Advantage', 'Recent Form'],
            };
        }

        return predictions[0];
    }

    async createPrediction(data: { matchId: string; winningTeam: string; probability: number }) {
        return this.predictionsRepository.create(data);
    }

    async getRecentPredictions(limit: number = 10) {
        return this.predictionsRepository.findRecent(limit);
    }
}
