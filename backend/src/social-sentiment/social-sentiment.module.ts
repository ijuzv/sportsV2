import { Module } from '@nestjs/common';
import { SocialSentimentController } from './social-sentiment.controller';
import { SocialSentimentService } from './social-sentiment.service';
import { SocialSentimentRepository } from './social-sentiment.repository';

@Module({
    controllers: [SocialSentimentController],
    providers: [SocialSentimentService, SocialSentimentRepository],
    exports: [SocialSentimentService],
})
export class SocialSentimentModule { }
