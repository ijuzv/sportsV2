import axios from 'axios';

const api = axios.create({
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4000',
    headers: {
        'Content-Type': 'application/json',
    },
});

// AI Service
export const aiService = {
    generateCommentary: (text?: string, style?: string) =>
        api.post('/ai/commentary', { text, style }),
    getLogs: () => api.get('/ai/logs'),
    getSocialSentiment: () => api.get('/ai/sentiment'),
    getPredictions: () => api.get('/ai/predictions'),
};

// Match Service
export const matchService = {
    getSummary: (matchId?: string) =>
        api.get('/match/summary', { params: { matchId } }),
    getTopPerformers: (matchId?: string) =>
        api.get('/match/top-performers', { params: { matchId } }),
    getLiveMatches: () => api.get('/match/live'),
    getUpcomingMatches: () => api.get('/match/upcoming'),
    getMatchHistory: (limit?: number) =>
        api.get('/match/history', { params: { limit } }),
    getMatchDetails: (matchId: string) =>
        api.get(`/match/${matchId}/details`),
    getMatchTimeline: (matchId: string) =>
        api.get(`/match/${matchId}/timeline`),
};

// Player Service
export const playerService = {
    getAllPlayers: () => api.get('/players'),
    getPlayer: (id: string) => api.get(`/players/${id}`),
    getPlayerStats: (id: string) => api.get(`/players/${id}/stats`),
    getPlayerHistory: (id: string) => api.get(`/players/${id}/history`),
    getPlayerHeatmap: (id: string) => api.get(`/players/${id}/heatmap`),
};

// Social Sentiment Service
export const socialSentimentService = {
    getSentiment: () => api.get('/social-sentiment'),
    getTrending: () => api.get('/social-sentiment/trending'),
};

// Predictions Service
export const predictionsService = {
    getByMatchId: (matchId: string) => api.get(`/predictions/${matchId}`),
    getRecent: () => api.get('/predictions'),
    create: (data: { matchId: string; winningTeam: string; probability: number }) =>
        api.post('/predictions', data),
};

// User Preferences Service
export const userPreferencesService = {
    get: (userId: string) => api.get(`/user-preferences/${userId}`),
    update: (userId: string, data: { favoriteTeam?: string; commentaryStyle?: string }) =>
        api.put(`/user-preferences/${userId}`, data),
};

// Multimedia Service
export const multimediaService = {
    getHighlights: () => api.get('/multimedia/highlights'),
    getPhotos: () => api.get('/multimedia/photos'),
    getPolls: () => api.get('/multimedia/polls'),
    votePoll: (pollId: string, optionId: string) =>
        api.post(`/multimedia/polls/${pollId}/vote`, { optionId }),
};

// Mock Data Service (for events)
export const mockDataService = {
    getEvents: () => api.get('/mockdata/events'),
};

export default api;
