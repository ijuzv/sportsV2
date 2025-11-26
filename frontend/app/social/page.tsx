'use client';

import React, { useEffect, useState } from 'react';
import SentimentAnalysis from '../../components/SentimentAnalysis';
import { socialSentimentService } from '../../lib/api';

export default function SocialPage() {
  const [sentimentData, setSentimentData] = useState<any[]>([]);
  const [trendingTopics, setTrendingTopics] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchSocialSignals = async () => {
      try {
        const [sentimentRes, trendingRes] = await Promise.all([
          socialSentimentService.getSentiment(),
          socialSentimentService.getTrending(),
        ]);

        const chartData = sentimentRes.data.slice().reverse().map((entry: any) => ({
          time: new Date(entry.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          positive: entry.sentiment === 'Positive' ? entry.count : 0,
          negative: entry.sentiment === 'Negative' ? entry.count : 0,
        }));

        setSentimentData(chartData);
        setTrendingTopics(trendingRes.data);
      } catch (error) {
        console.error('Failed to fetch social sentiment', error);
      } finally {
        setLoading(false);
      }
    };

    fetchSocialSignals();
    const interval = setInterval(fetchSocialSignals, 10000); // Auto-refresh every 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Social Pulse</h1>
          <p className="text-slate-400">
            Real-time fan reactions and trending topics from social media
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Sentiment Chart */}
          <div className="lg:col-span-2">
            <SentimentAnalysis data={sentimentData} />
            
            {/* Sentiment Summary Cards */}
            <div className="grid grid-cols-3 gap-4 mt-6">
              <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-center">
                <div className="text-3xl font-bold text-green-400 mb-1">
                  {sentimentData.reduce((sum, d) => sum + d.positive, 0)}
                </div>
                <div className="text-sm text-slate-400">Positive Mentions</div>
              </div>
              <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-center">
                <div className="text-3xl font-bold text-red-400 mb-1">
                  {sentimentData.reduce((sum, d) => sum + d.negative, 0)}
                </div>
                <div className="text-sm text-slate-400">Negative Mentions</div>
              </div>
              <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 text-center">
                <div className="text-3xl font-bold text-blue-400 mb-1">
                  {((sentimentData.reduce((sum, d) => sum + d.positive, 0) / 
                    (sentimentData.reduce((sum, d) => sum + d.positive + d.negative, 0) || 1)) * 100).toFixed(0)}%
                </div>
                <div className="text-sm text-slate-400">Positive Ratio</div>
              </div>
            </div>
          </div>

          {/* Trending Topics */}
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <div className="flex justify-between items-center mb-4">
              <h3 className="text-xl font-bold text-white">Trending Topics</h3>
              <span className="px-2 py-1 bg-green-500/20 text-green-400 rounded-full text-xs font-bold animate-pulse">
                LIVE
              </span>
            </div>
            <ul className="space-y-3">
              {trendingTopics.map((topic) => (
                <li key={topic.trend} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg hover:bg-slate-800 transition-colors">
                  <div>
                    <span className={`font-bold ${topic.sentiment === 'Negative' ? 'text-red-400' : 'text-blue-400'}`}>
                      {topic.trend}
                    </span>
                    <p className="text-xs text-slate-500 mt-1">{topic.platform}</p>
                  </div>
                  <span className="text-xs text-slate-400">{topic.mentions.toLocaleString()}</span>
                </li>
              ))}
              {trendingTopics.length === 0 && (
                <li className="text-slate-500 text-sm text-center py-4">
                  Gathering crowd buzz...
                </li>
              )}
            </ul>
          </div>
        </div>

        {/* Word Cloud Section */}
        <div className="mt-6 bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-4">Popular Keywords</h3>
          <div className="flex flex-wrap gap-3 justify-center items-center min-h-[200px]">
            {['Cricket', 'Amazing', 'Six', 'Wicket', 'Century', 'Boundary', 'Catch', 'Run Out'].map((word, index) => (
              <span
                key={word}
                className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full font-bold hover:bg-blue-500/30 transition-colors cursor-pointer"
                style={{
                  fontSize: `${1 + (Math.random() * 1.5)}rem`,
                  opacity: 0.6 + (Math.random() * 0.4),
                }}
              >
                {word}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
