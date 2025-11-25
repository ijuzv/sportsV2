import { Injectable } from '@nestjs/common';
import { SocialSentimentRepository } from './social-sentiment.repository';

@Injectable()
export class SocialSentimentService {
    constructor(private readonly socialSentimentRepository: SocialSentimentRepository) { }

    async getSocialSentiment() {
        return this.socialSentimentRepository.findRecent();
    }

    async getSentimentByPlatform(platform: string) {
        return this.socialSentimentRepository.findByPlatform(platform);
    }

    async createSentiment(data: { platform: string; sentiment: string; trend: string; count?: number }) {
        return this.socialSentimentRepository.create({
            ...data,
            count: data.count ?? 100,
        });
    }

    async getTrendingTopics(limit: number = 5) {
        const entries = await this.socialSentimentRepository.findAll();
        const metrics = entries.reduce<Record<string, { mentions: number; sentiment: string }>>((acc, entry) => {
            const current = acc[entry.trend] || { mentions: 0, sentiment: entry.sentiment };
            acc[entry.trend] = {
                mentions: current.mentions + entry.count,
                sentiment: entry.sentiment,
            };
            return acc;
        }, {});

        return Object.entries(metrics)
            .map(([trend, value]) => ({ trend, ...value }))
            .sort((a, b) => b.mentions - a.mentions)
            .slice(0, limit);
    }
}
