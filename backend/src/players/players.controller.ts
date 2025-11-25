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
}
