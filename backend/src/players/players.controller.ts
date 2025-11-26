import { Controller, Get, Param } from '@nestjs/common';
import { PlayersService } from './players.service';

@Controller('players')
export class PlayersController {
    constructor(private readonly playersService: PlayersService) { }

    @Get()
    async getAllPlayers() {
        return this.playersService.getAllPlayers();
    }

    @Get(':id')
    async getPlayer(@Param('id') id: string) {
        return this.playersService.getPlayer(id);
    }

    @Get(':id/stats')
    async getPlayerStats(@Param('id') id: string) {
        return this.playersService.getPlayerStats(id);
    }

    @Get(':id/history')
    async getPlayerHistory(@Param('id') id: string) {
        return this.playersService.getPlayerHistory(id);
    }

    @Get(':id/heatmap')
    async getPlayerHeatmap(@Param('id') id: string) {
        return this.playersService.getPlayerHeatmap(id);
    }
}
