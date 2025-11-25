import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { Prediction, Prisma } from '@prisma/client';

@Injectable()
export class PredictionsRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(data: Prisma.PredictionCreateInput): Promise<Prediction> {
        return this.prisma.prediction.create({
            data,
        });
    }

    async findByMatchId(matchId: string): Promise<Prediction[]> {
        return this.prisma.prediction.findMany({
            where: { matchId },
            orderBy: { createdAt: 'desc' },
        });
    }

    async findRecent(limit: number = 10): Promise<Prediction[]> {
        return this.prisma.prediction.findMany({
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }

    async findAll(): Promise<Prediction[]> {
        return this.prisma.prediction.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
}
