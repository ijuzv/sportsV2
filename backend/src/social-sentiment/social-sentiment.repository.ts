import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SocialSentiment, Prisma } from '@prisma/client';

@Injectable()
export class SocialSentimentRepository {
    constructor(private readonly prisma: PrismaService) { }

    async create(data: Prisma.SocialSentimentCreateInput): Promise<SocialSentiment> {
        return this.prisma.socialSentiment.create({
            data,
        });
    }

    async findRecent(limit: number = 50): Promise<SocialSentiment[]> {
        return this.prisma.socialSentiment.findMany({
            orderBy: { timestamp: 'desc' },
            take: limit,
        });
    }

    async findByPlatform(platform: string): Promise<SocialSentiment[]> {
        return this.prisma.socialSentiment.findMany({
            where: { platform },
            orderBy: { timestamp: 'desc' },
        });
    }

    async findAll(): Promise<SocialSentiment[]> {
        return this.prisma.socialSentiment.findMany({
            orderBy: { timestamp: 'desc' },
        });
    }
}
