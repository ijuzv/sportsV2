'use client';

import React, { useEffect, useState } from 'react';
import ScoreBoard from '../../components/ScoreBoard';
import CommentaryFeed from '../../components/CommentaryFeed';
import SentimentAnalysis from '../../components/SentimentAnalysis';
import PredictionCard from '../../components/PredictionCard';
import MultimediaHub from '../../components/MultimediaHub';
import api from '../../lib/api';

export default function Dashboard() {
  const [matchData, setMatchData] = useState<any>(null);
  const [commentary, setCommentary] = useState<any[]>([]);
  const [sentiment, setSentiment] = useState<any[]>([]);
  const [prediction, setPrediction] = useState<any>(null);
  const [generatingCommentary, setGeneratingCommentary] = useState(false);
  const MATCH_ID = 'eng-aus-t20-2025-11-24';

  useEffect(() => {
    // Poll for data (simulated real-time)
    const fetchData = async () => {
      try {
        const [summaryRes, eventsRes, sentimentRes] = await Promise.all([
          api.get('/match/summary'),
          api.get('/mockdata/events'),
          api.get('/social-sentiment'),
        ]);

        const summary = summaryRes.data;
        const events = eventsRes.data;
        const sentiments = sentimentRes.data;

        setMatchData({
          matchId: summary.matchId,
          team1: summary.team1,
          team2: summary.team2,
          score1: summary.team1Score,
          score2: summary.team2Score,
          status: summary.status,
          result: summary.result,
        });

        const comms = events.map((e: any) => ({
          id: e.id,
          text: e.eventJson.commentary?.[0]?.commentary_text || 'Ball delivered...',
          sentiment: e.eventJson.commentary?.[0]?.tone === 'excited' ? 'Positive' : 'Neutral',
          timestamp: e.createdAt,
        }));
        setCommentary(comms);

        const chartData = sentiments.slice().reverse().map((s: any) => ({
          time: new Date(s.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          positive: s.sentiment === 'Positive' ? s.count : 0,
          negative: s.sentiment === 'Negative' ? s.count : 0,
        }));
        setSentiment(chartData);

        const targetMatchId = summary.matchId || MATCH_ID;
        const predRes = await api.get(`/predictions/${targetMatchId}`);
        setPrediction(predRes.data);

      } catch (error) {
        console.error("Error fetching dashboard data", error);
      }
    };

    fetchData();
    const interval = setInterval(fetchData, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleGenerateCommentary = async () => {
    setGeneratingCommentary(true);
    try {
      const response = await api.post('/ai/commentary', {
        text: 'Generate exciting cricket commentary',
        style: 'excited',
      });
      
      // Add the new commentary to the feed
      const newComment = {
        id: Date.now(),
        text: response.data.commentary,
        sentiment: response.data.sentiment,
        timestamp: new Date().toISOString(),
      };
      setCommentary([newComment, ...commentary]);
    } catch (error) {
      console.error('Failed to generate commentary', error);
    } finally {
      setGeneratingCommentary(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8 font-sans">
      <header className="mb-8 flex justify-between items-center">
        <div />
        <div className="flex gap-4">
            <button 
              onClick={handleGenerateCommentary}
              disabled={generatingCommentary}
              className="bg-blue-600 hover:bg-blue-500 disabled:bg-blue-700 disabled:cursor-not-allowed text-white px-4 py-2 rounded-lg font-bold text-sm transition-colors flex items-center gap-2"
            >
              {generatingCommentary ? (
                <>
                  <svg className="animate-spin h-4 w-4" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Generating...
                </>
              ) : (
                'Generate Commentary'
              )}
            </button>
        </div>
      </header>

      <div className="grid grid-cols-12 gap-6">
        {/* Left Column: Main Feed */}
        <div className="col-span-12 lg:col-span-8 space-y-6">
          <ScoreBoard matchData={matchData} />
          
          <div className="grid grid-cols-2 gap-6">
             <MultimediaHub />
             <PredictionCard prediction={prediction} />
          </div>

          <CommentaryFeed commentary={commentary} />
        </div>

        {/* Right Column: Analytics & Social */}
        <div className="col-span-12 lg:col-span-4 space-y-6">
          <SentimentAnalysis data={sentiment} />
          
          {/* Placeholder for Player Stats/Heatmap */}
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 h-[300px] flex items-center justify-center text-slate-600">
            Player Heatmap Area
          </div>
        </div>
      </div>
    </div>
  );
}
