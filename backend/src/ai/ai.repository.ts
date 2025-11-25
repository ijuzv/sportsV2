import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { CommentaryLog, Prisma } from '@prisma/client';

@Injectable()
export class AiRepository {
    constructor(private readonly prisma: PrismaService) { }

    async createLog(data: Prisma.CommentaryLogCreateInput): Promise<CommentaryLog> {
        return this.prisma.commentaryLog.create({
            data,
        });
    }

    async findRecentLogs(limit: number = 20): Promise<CommentaryLog[]> {
        return this.prisma.commentaryLog.findMany({
            orderBy: { createdAt: 'desc' },
            take: limit,
        });
    }

    async findAll(): Promise<CommentaryLog[]> {
        return this.prisma.commentaryLog.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
}
