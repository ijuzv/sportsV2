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
}

