import { Injectable } from '@nestjs/common';

@Injectable()
export class MultimediaService {
    async getHighlights() {
        // Mock highlights data
        return [
            {
                id: '1',
                title: 'Warner\'s Explosive Six',
                description: 'David Warner smashes a massive six over long-on',
                thumbnail: '/highlights/warner-six.jpg',
                videoUrl: '/videos/warner-six.mp4',
                duration: '00:15',
                views: 12500,
                matchId: 'eng-aus-t20-2025-11-24',
            },
            {
                id: '2',
                title: 'Spectacular Catch by Stokes',
                description: 'Ben Stokes takes an incredible diving catch at the boundary',
                thumbnail: '/highlights/stokes-catch.jpg',
                videoUrl: '/videos/stokes-catch.mp4',
                duration: '00:12',
                views: 8900,
                matchId: 'eng-aus-t20-2025-11-24',
            },
            {
                id: '3',
                title: 'Bumrah\'s Perfect Yorker',
                description: 'Jasprit Bumrah delivers a perfect yorker to clean up the stumps',
                thumbnail: '/highlights/bumrah-yorker.jpg',
                videoUrl: '/videos/bumrah-yorker.mp4',
                duration: '00:10',
                views: 15200,
                matchId: 'ind-pak-odi-2025-11-20',
            },
        ];
    }

    async getPhotos() {
        // Mock photo gallery data
        return [
            {
                id: '1',
                title: 'Team Celebration',
                url: '/photos/celebration-1.jpg',
                photographer: 'ICC Media',
                likes: 2340,
                matchId: 'eng-aus-t20-2025-11-24',
            },
            {
                id: '2',
                title: 'Stadium Atmosphere',
                url: '/photos/stadium-1.jpg',
                photographer: 'Getty Images',
                likes: 1890,
                matchId: 'eng-aus-t20-2025-11-24',
            },
            {
                id: '3',
                title: 'Player Portrait',
                url: '/photos/player-1.jpg',
                photographer: 'ESPN Cricinfo',
                likes: 3120,
                matchId: 'eng-aus-t20-2025-11-24',
            },
        ];
    }

    async getPolls() {
        // Mock polls data
        return [
            {
                id: '1',
                question: 'Who will be the Player of the Match?',
                options: [
                    { id: 'a', text: 'David Warner', votes: 1250 },
                    { id: 'b', text: 'Ben Stokes', votes: 890 },
                    { id: 'c', text: 'Pat Cummins', votes: 670 },
                    { id: 'd', text: 'Jos Buttler', votes: 420 },
                ],
                totalVotes: 3230,
                active: true,
            },
            {
                id: '2',
                question: 'Which team will win the series?',
                options: [
                    { id: 'a', text: 'Australia', votes: 2100 },
                    { id: 'b', text: 'England', votes: 1800 },
                ],
                totalVotes: 3900,
                active: true,
            },
        ];
    }

    async votePoll(pollId: string, optionId: string) {
        // Mock vote submission
        return {
            success: true,
            message: 'Vote recorded successfully',
            pollId,
            optionId,
        };
    }
}
