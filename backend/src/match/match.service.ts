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

    async getLiveMatches() {
        return this.matchRepository.getLiveMatches();
    }

    async getUpcomingMatches() {
        return this.matchRepository.getUpcomingMatches();
    }

    async getMatchHistory(limit: number = 10) {
        return this.matchRepository.getMatchHistory(limit);
    }

    async getMatchDetails(matchId: string) {
        const details = await this.matchRepository.getMatchDetails(matchId);
        if (!details) {
            throw new NotFoundException('Match not found');
        }
        return details;
    }

    async getMatchTimeline(matchId: string) {
        return this.matchRepository.getMatchTimeline(matchId);
    }
}

