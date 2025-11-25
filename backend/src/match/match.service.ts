import { Injectable, NotFoundException } from '@nestjs/common';
import { MatchRepository } from './match.repository';

@Injectable()
export class MatchService {
    constructor(private readonly matchRepository: MatchRepository) { }

    async getSummary(matchId?: string) {
        const summary = await this.matchRepository.getSummary(matchId);
        if (!summary) {
            throw new NotFoundException('Match summary not found');
        }
        return summary;
    }

    async getTopPerformers(matchId?: string) {
        return this.matchRepository.getTopPerformers(matchId);
    }
}

