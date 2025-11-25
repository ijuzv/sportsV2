import { Controller, Post, Get, Body } from '@nestjs/common';
import { AiService } from './ai.service';

@Controller('ai')
export class AiController {
    constructor(private readonly aiService: AiService) { }

    @Post('commentary')
    async generateCommentary(@Body() body: { text: string; style?: string }) {
        return this.aiService.generateCommentary(body.text, body.style);
    }

    @Get('logs')
    async getLogs() {
        return this.aiService.getLogs();
    }

    @Get('sentiment')
    async getSentiment() {
        return this.aiService.getSocialSentiment();
    }

    @Get('predictions')
    async getPredictions() {
        return this.aiService.getPredictions();
    }
}
