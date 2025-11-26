import { Controller, Get, Post, Param, Body } from '@nestjs/common';
import { MultimediaService } from './multimedia.service';

@Controller('multimedia')
export class MultimediaController {
    constructor(private readonly multimediaService: MultimediaService) { }

    @Get('highlights')
    async getHighlights() {
        return this.multimediaService.getHighlights();
    }

    @Get('photos')
    async getPhotos() {
        return this.multimediaService.getPhotos();
    }

    @Get('polls')
    async getPolls() {
        return this.multimediaService.getPolls();
    }

    @Post('polls/:id/vote')
    async votePoll(@Param('id') id: string, @Body() body: { optionId: string }) {
        return this.multimediaService.votePoll(id, body.optionId);
    }
}
