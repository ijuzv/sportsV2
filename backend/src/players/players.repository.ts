import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Player, Prisma } from '@prisma/client';

@Injectable()
export class PlayersRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findAll(): Promise<Player[]> {
        return this.prisma.player.findMany();
    }

    async findById(id: string): Promise<Player | null> {
        return this.prisma.player.findUnique({
            where: { id },
        });
    }

    async create(data: Prisma.PlayerCreateInput): Promise<Player> {
        return this.prisma.player.create({
            data,
        });
    }

    async update(id: string, data: Prisma.PlayerUpdateInput): Promise<Player> {
        return this.prisma.player.update({
            where: { id },
            data,
        });
    }

    async delete(id: string): Promise<Player> {
        return this.prisma.player.delete({
            where: { id },
        });
    }

    async getPlayerStats(id: string) {
        const performances = await this.prisma.playerPerformance.findMany({
            where: { playerId: id },
            orderBy: { createdAt: 'desc' },
        });

        if (performances.length === 0) {
            return {
                totalRuns: 0,
                totalBalls: 0,
                averageStrikeRate: 0,
                matches: 0,
                highScore: 0,
            };
        }

        const totalRuns = performances.reduce((sum, p) => sum + p.runs, 0);
        const totalBalls = performances.reduce((sum, p) => sum + p.balls, 0);
        const avgStrikeRate = performances.reduce((sum, p) => sum + p.strikeRate, 0) / performances.length;
        const highScore = Math.max(...performances.map(p => p.runs));

        return {
            totalRuns,
            totalBalls,
            averageStrikeRate: parseFloat(avgStrikeRate.toFixed(2)),
            matches: performances.length,
            highScore,
        };
    }

    async getPlayerHistory(id: string) {
        return this.prisma.playerPerformance.findMany({
            where: { playerId: id },
            orderBy: { createdAt: 'desc' },
            take: 20,
        });
    }

    async getPlayerHeatmap(id: string) {
        // Mock heatmap data - in a real app this would come from ball-by-ball data
        return {
            playerId: id,
            zones: [
                { zone: 'cover', runs: 45, balls: 32 },
                { zone: 'midwicket', runs: 38, balls: 28 },
                { zone: 'straight', runs: 52, balls: 35 },
                { zone: 'square-leg', runs: 28, balls: 22 },
                { zone: 'third-man', runs: 22, balls: 18 },
                { zone: 'fine-leg', runs: 15, balls: 12 },
            ],
        };
    }
}
