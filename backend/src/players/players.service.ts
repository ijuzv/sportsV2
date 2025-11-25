import { Injectable } from '@nestjs/common';
import { PlayersRepository } from './players.repository';

@Injectable()
export class PlayersService {
    constructor(private readonly playersRepository: PlayersRepository) { }

    async getAllPlayers() {
        return this.playersRepository.findAll();
    }

    async getPlayer(id: string) {
        return this.playersRepository.findById(id);
    }
}
