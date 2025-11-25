import { Injectable } from '@nestjs/common';
import { MockDataRepository } from './mockdata.repository';
import * as fs from 'fs';
import * as path from 'path';

@Injectable()
export class MockDataService {
    constructor(private readonly mockDataRepository: MockDataRepository) { }

    async generateEvents() {
        const seedDir = path.join(process.cwd(), 'seed');

        // Read feed files
        const physicsFeed = JSON.parse(fs.readFileSync(path.join(seedDir, 'physics-feed.json'), 'utf-8'));
        const commentaryFeed = JSON.parse(fs.readFileSync(path.join(seedDir, 'commentary-feed.json'), 'utf-8'));
        const matchStatsFeed = JSON.parse(fs.readFileSync(path.join(seedDir, 'match-statistics-feed.json'), 'utf-8'));

        // Group by ball (simplified logic for demo)
        // We'll take the first 50 balls from physics feed as the base
        const eventsToCreate = [];

        // Helper to find related events
        const findEvents = (feed: any[], ball: number, over: number) => {
            return feed.filter(e => e.ball_number === ball && e.over_number === over);
        };

        // Iterate through physics events to drive the timeline
        // Note: This is a simplified aggregation. In a real app, we'd stream and correlate by ID.
        const uniqueBalls = new Set();

        for (const physicsEvent of physicsFeed) {
            const key = `${physicsEvent.over_number}-${physicsEvent.ball_number}`;
            if (uniqueBalls.has(key)) continue;
            uniqueBalls.add(key);

            if (uniqueBalls.size > 50) break; // Limit to 50 balls

            const over = physicsEvent.over_number;
            const ball = physicsEvent.ball_number;

            const commentary = findEvents(commentaryFeed, ball, over);
            const stats = findEvents(matchStatsFeed, ball, over);

            const aggregatedEvent = {
                physics: physicsEvent,
                commentary: commentary,
                stats: stats,
            };

            eventsToCreate.push({
                matchId: physicsEvent.match_id,
                innings: physicsEvent.innings,
                over: over,
                ball: ball,
                eventType: 'delivery',
                eventJson: aggregatedEvent,
            });
        }

        // Bulk insert
        await this.mockDataRepository.createMany(eventsToCreate);

        return { message: `Generated ${eventsToCreate.length} ball events`, count: eventsToCreate.length };
    }

    async getEvents() {
        return this.mockDataRepository.findMany({ take: 100 });
    }
}
