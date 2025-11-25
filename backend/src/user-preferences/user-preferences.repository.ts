import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { UserPreference, Prisma } from '@prisma/client';

@Injectable()
export class UserPreferencesRepository {
    constructor(private readonly prisma: PrismaService) { }

    async findByUserId(userId: string): Promise<UserPreference | null> {
        return this.prisma.userPreference.findUnique({
            where: { userId },
        });
    }

    async upsert(userId: string, data: Prisma.UserPreferenceUpdateInput): Promise<UserPreference> {
        return this.prisma.userPreference.upsert({
            where: { userId },
            update: data,
            create: {
                userId,
                favoriteTeam: typeof data.favoriteTeam === 'string' ? data.favoriteTeam : null,
                commentaryStyle: typeof data.commentaryStyle === 'string' ? data.commentaryStyle : null,
            },
        });
    }

    async findAll(): Promise<UserPreference[]> {
        return this.prisma.userPreference.findMany();
    }

    async delete(userId: string): Promise<UserPreference> {
        return this.prisma.userPreference.delete({
            where: { userId },
        });
    }
}
