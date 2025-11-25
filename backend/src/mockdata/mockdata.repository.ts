import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { BallEvent, Prisma } from '@prisma/client';

@Injectable()
export class MockDataRepository {
    constructor(private readonly prisma: PrismaService) { }

    async createMany(data: Prisma.BallEventCreateManyInput[]): Promise<{ count: number }> {
        return this.prisma.ballEvent.createMany({
            data,
        });
    }

    async findMany(options?: {
        take?: number;
        orderBy?: Prisma.BallEventOrderByWithRelationInput;
    }): Promise<BallEvent[]> {
        return this.prisma.ballEvent.findMany({
            orderBy: options?.orderBy || { createdAt: 'desc' },
            take: options?.take || 100,
        });
    }

    async findByMatchId(matchId: string): Promise<BallEvent[]> {
        return this.prisma.ballEvent.findMany({
            where: { matchId },
            orderBy: { createdAt: 'asc' },
        });
    }

    async deleteAll(): Promise<{ count: number }> {
        return this.prisma.ballEvent.deleteMany({});
    }
}
