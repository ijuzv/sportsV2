import { PrismaClient, Prisma } from '@prisma/client';
import * as fs from 'fs';
import * as path from 'path';

const prisma = new PrismaClient();

const readSeedFile = (seedDir: string, filename: string) => {
    const filePath = path.join(seedDir, filename);
    if (!fs.existsSync(filePath)) {
        throw new Error(`Missing seed file: ${filename}`);
    }
    return JSON.parse(fs.readFileSync(filePath, 'utf-8'));
};

async function resetTables() {
    await prisma.$transaction([
        prisma.commentaryLog.deleteMany(),
        prisma.ballEvent.deleteMany(),
        prisma.socialSentiment.deleteMany(),
        prisma.prediction.deleteMany(),
        prisma.playerPerformance.deleteMany(),
        prisma.matchSummary.deleteMany(),
        prisma.player.deleteMany(),
    ]);
}

async function seedPlayers(metadata: any) {
    const { teams } = metadata;
    const withTeam = (teamPlayers: any[], teamName: string) =>
        teamPlayers.map((player) => ({
            id: player.id,
            name: player.name,
            role: player.role,
            team: teamName,
        }));

    const players = [...withTeam(teams.team1.players, teams.team1.name), ...withTeam(teams.team2.players, teams.team2.name)];

    for (const player of players) {
        await prisma.player.upsert({
            where: { id: player.id },
            update: {
                name: player.name,
                role: player.role,
                team: player.team,
            },
            create: player,
        });
    }
    console.log(`Seeded ${players.length} players`);
}

async function seedMatchSummary(metadata: any) {
    const inningsOne = metadata.innings.find((inning: any) => inning.number === 1);
    const inningsTwo = metadata.innings.find((inning: any) => inning.number === 2);

    await prisma.matchSummary.upsert({
        where: { matchId: metadata.match_id },
        update: {
            team1Score: `${inningsOne.total_runs}/${inningsOne.total_wickets} (${inningsOne.total_overs})`,
            team2Score: `${inningsTwo.total_runs}/${inningsTwo.total_wickets} (${inningsTwo.total_overs})`,
            status: metadata.result.status === 'completed' ? 'COMPLETED' : 'LIVE',
            result: metadata.result.projected_winner
                ? `${metadata.result.projected_winner} projected to win by ${metadata.result.projected_margin}`
                : metadata.result.status,
        },
        create: {
            matchId: metadata.match_id,
            team1: metadata.teams.team1.name,
            team2: metadata.teams.team2.name,
            team1Score: `${inningsOne.total_runs}/${inningsOne.total_wickets} (${inningsOne.total_overs})`,
            team2Score: `${inningsTwo.total_runs}/${inningsTwo.total_wickets} (${inningsTwo.total_overs})`,
            status: metadata.result.status === 'completed' ? 'COMPLETED' : 'LIVE',
            result: metadata.result.projected_winner
                ? `${metadata.result.projected_winner} projected to win by ${metadata.result.projected_margin}`
                : metadata.result.status,
        },
    });
    console.log('Seeded match summary');
}

async function seedPlayerPerformances(metadata: any) {
    const performances = metadata.top_scorers.map((scorer: any) => ({
        matchId: metadata.match_id,
        playerId: scorer.player.toLowerCase().replace(/\s+/g, '_'),
        playerName: scorer.player,
        team: scorer.team,
        runs: scorer.runs,
        balls: scorer.balls,
        strikeRate: scorer.strike_rate,
    }));

    await prisma.playerPerformance.createMany({ data: performances });
    console.log('Seeded player performances');
}

function emotionToSentiment(emotion: string): 'Positive' | 'Negative' | 'Neutral' {
    const normalized = (emotion || '').toLowerCase();
    const positive = ['joy', 'approval', 'excitement'];
    const negative = ['frustration', 'anger', 'concern'];
    if (positive.includes(normalized)) return 'Positive';
    if (negative.includes(normalized)) return 'Negative';
    return 'Neutral';
}

async function seedSocialSentiment(seedDir: string) {
    const crowdReactions = readSeedFile(seedDir, 'crowd-reactions-feed.json');
    const entries = crowdReactions.slice(0, 25).map((reaction: any, index: number) => {
        const cheerIntensity = typeof reaction.cheer_intensity === 'number' ? reaction.cheer_intensity : 0.5;
        return {
        platform: index % 2 === 0 ? 'Twitter' : 'Reddit',
        sentiment: emotionToSentiment((reaction.dominant_emotion || '').toLowerCase()),
        trend: reaction.chant_type ? `#${reaction.chant_type.replace(/_/g, '')}` : '#AUSvENG',
            count: Math.max(50, Math.round(cheerIntensity * 100)),
        timestamp: new Date(reaction.timestamp),
        };
    });

    await prisma.socialSentiment.createMany({ data: entries });
    console.log('Seeded social sentiment entries');
}

async function seedPredictions(metadata: any) {
    await prisma.prediction.create({
        data: {
            matchId: metadata.match_id,
            winningTeam: metadata.result.projected_winner || metadata.teams.team1.name,
            probability: 0.78,
            factors: [
                `Powerplay runs: ${metadata.match_highlights.powerplay_runs}`,
                `Death overs runs: ${metadata.match_highlights.death_overs_runs}`,
                `Highest partnership: ${metadata.match_highlights.highest_partnership.runs} runs`,
            ],
        },
    });
    console.log('Seeded prediction');
}

async function seedBallEvents(seedDir: string) {
    const physicsFeed = readSeedFile(seedDir, 'physics-feed.json');
    const commentaryFeed = readSeedFile(seedDir, 'commentary-feed.json');
    const statsFeed = readSeedFile(seedDir, 'match-statistics-feed.json');

    const findEvents = (feed: any[], ball: number, over: number) =>
        feed.filter((event) => event.ball_number === ball && event.over_number === over);

    const seen = new Set<string>();
    const events: Prisma.BallEventCreateManyInput[] = [];

    for (const physicsEvent of physicsFeed) {
        const key = `${physicsEvent.innings}-${physicsEvent.over_number}-${physicsEvent.ball_number}`;
        if (seen.has(key)) continue;
        seen.add(key);

        if (events.length >= 60) break;

        events.push({
            matchId: physicsEvent.match_id,
            innings: physicsEvent.innings,
            over: physicsEvent.over_number,
            ball: physicsEvent.ball_number,
            eventType: physicsEvent.event_type || 'delivery',
            eventJson: {
                physics: physicsEvent,
                commentary: findEvents(commentaryFeed, physicsEvent.ball_number, physicsEvent.over_number),
                stats: findEvents(statsFeed, physicsEvent.ball_number, physicsEvent.over_number),
            } as Prisma.JsonObject,
        });
    }

    await prisma.ballEvent.createMany({ data: events });
    console.log(`Seeded ${events.length} ball events`);
}

async function main() {
    const seedDir = path.join(__dirname, '../seed');
    const metadata = readSeedFile(seedDir, 'match-metadata.json');

    await resetTables();
    await seedPlayers(metadata);
    await seedMatchSummary(metadata);
    await seedPlayerPerformances(metadata);
    await seedPredictions(metadata);
    await seedSocialSentiment(seedDir);
    await seedBallEvents(seedDir);
}

main()
    .then(() => {
        console.log('Database seeded successfully');
    })
    .catch((error) => {
        console.error('Seeding failed', error);
        process.exit(1);
    })
    .finally(async () => {
        await prisma.$disconnect();
    });
