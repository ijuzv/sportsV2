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
}
