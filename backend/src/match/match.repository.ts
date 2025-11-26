import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class MatchRepository {
    constructor(private readonly prisma: PrismaService) { }

    async getSummary(matchId?: string) {
        return this.prisma.matchSummary.findFirst({
            where: matchId ? { matchId } : undefined,
        });
    }

    async getTopPerformers(matchId?: string) {
        return this.prisma.playerPerformance.findMany({
            where: matchId ? { matchId } : undefined,
            orderBy: { runs: 'desc' },
            take: 8,
        });
    }

    async getLiveMatches() {
        return this.prisma.matchSummary.findMany({
            where: { status: 'Live' },
            orderBy: { updatedAt: 'desc' },
        });
    }

    async getUpcomingMatches() {
        return this.prisma.matchSummary.findMany({
            where: { status: 'Upcoming' },
            orderBy: { createdAt: 'desc' },
            take: 10,
        });
    }

    async getMatchHistory(limit: number = 10) {
        return this.prisma.matchSummary.findMany({
            where: { status: 'Completed' },
            orderBy: { updatedAt: 'desc' },
            take: limit,
        });
    }

    async getMatchDetails(matchId: string) {
        return this.prisma.matchSummary.findUnique({
            where: { matchId },
        });
    }

    async getMatchTimeline(matchId: string) {
        return this.prisma.ballEvent.findMany({
            where: { matchId },
            orderBy: [
                { innings: 'asc' },
                { over: 'asc' },
                { ball: 'asc' },
            ],
        });
    }
}

