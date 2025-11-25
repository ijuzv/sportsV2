import { Injectable } from '@nestjs/common';
import { AiRepository } from './ai.repository';

@Injectable()
export class AiService {
    constructor(private readonly aiRepository: AiRepository) { }

    async generateCommentary(text: string, style: string = 'technical') {
        // Placeholder for Hugging Face API call
        // In a real app, we would call the API here.
        // For now, we'll simulate a response based on style.

        let commentary = `Simulated AI Commentary for: ${text}`;
        let sentiment = 'Neutral';

        if (style === 'comic') {
            commentary += " (Boom! Pow! What a shot!)";
            sentiment = 'Excited';
        } else if (style === 'excited') {
            commentary += " (UNBELIEVABLE SCENES!)";
            sentiment = 'Positive';
        }

        // Log to DB
        await this.aiRepository.createLog({
            text: commentary,
            sentiment: sentiment,
        });

        return { commentary, sentiment };
    }

    async getLogs() {
        return this.aiRepository.findRecentLogs(20);
    }

    async getSocialSentiment() {
        // Mock social sentiment data
        return [
            { platform: 'Twitter', sentiment: 'Positive', trend: '#AUSvENG', count: 1200 },
            { platform: 'Twitter', sentiment: 'Negative', trend: '#DroppedCatch', count: 300 },
            { platform: 'Reddit', sentiment: 'Neutral', trend: 'MatchThread', count: 500 },
        ];
    }

    async getPredictions() {
        // Mock prediction data
        return {
            matchId: 'eng-aus-t20-2025-11-24',
            winningTeam: 'Australia',
            probability: 0.75,
            factors: ['Batting Depth', 'Home Advantage', 'Recent Form'],
        };
    }
}
