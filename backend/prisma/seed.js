"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const client_1 = require("@prisma/client");
const fs = require("fs");
const path = require("path");
const prisma = new client_1.PrismaClient();
async function main() {
    const seedDir = path.join(__dirname, '../seed');
    const metadataPath = path.join(seedDir, 'match-metadata.json');
    if (!fs.existsSync(metadataPath)) {
        console.error('Metadata file not found:', metadataPath);
        return;
    }
    const metadata = JSON.parse(fs.readFileSync(metadataPath, 'utf-8'));
    const teams = metadata.teams;
    const playersToSeed = [];
    for (const p of teams.team1.players) {
        playersToSeed.push({
            id: p.id,
            name: p.name,
            role: p.role,
            team: teams.team1.name
        });
    }
    for (const p of teams.team2.players) {
        playersToSeed.push({
            id: p.id,
            name: p.name,
            role: p.role,
            team: teams.team2.name
        });
    }
    console.log(`Seeding ${playersToSeed.length} players...`);
    for (const player of playersToSeed) {
        await prisma.player.upsert({
            where: { id: player.id },
            update: {},
            create: player,
        });
    }
    console.log('Players seeded successfully.');
}
main()
    .catch((e) => {
    console.error(e);
    process.exit(1);
})
    .finally(async () => {
    await prisma.$disconnect();
});
//# sourceMappingURL=seed.js.map