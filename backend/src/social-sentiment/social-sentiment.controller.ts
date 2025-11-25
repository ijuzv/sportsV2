import { Controller, Get, Post, Body, Param } from '@nestjs/common';
import { SocialSentimentService } from './social-sentiment.service';

@Controller('social-sentiment')
export class SocialSentimentController {
    constructor(private readonly socialSentimentService: SocialSentimentService) { }

    @Get()
    async getSocialSentiment() {
        return this.socialSentimentService.getSocialSentiment();
    }

    @Get('platform/:platform')
    async getSentimentByPlatform(@Param('platform') platform: string) {
        return this.socialSentimentService.getSentimentByPlatform(platform);
    }

    @Post()
    async createSentiment(@Body() data: { platform: string; sentiment: string; trend: string; count?: number }) {
        return this.socialSentimentService.createSentiment(data);
    }

    @Get('trending')
    async getTrendingTopics() {
        return this.socialSentimentService.getTrendingTopics();
    }
}
