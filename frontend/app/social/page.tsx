'use client';

import React, { useEffect, useState } from 'react';
import SentimentAnalysis from '../../components/SentimentAnalysis';
import api from '../../lib/api';

export default function SocialPage() {
  const [sentimentData, setSentimentData] = useState<any[]>([]);
  const [trendingTopics, setTrendingTopics] = useState<any[]>([]);

  useEffect(() => {
    const fetchSocialSignals = async () => {
      try {
        const [sentimentRes, trendingRes] = await Promise.all([
          api.get('/social-sentiment'),
          api.get('/social-sentiment/trending'),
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
      }
    };

    fetchSocialSignals();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Social Pulse</h1>
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <SentimentAnalysis data={sentimentData} />
        </div>
        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-4">Trending Topics</h3>
            <ul className="space-y-3">
                {trendingTopics.map((topic) => (
                  <li key={topic.trend} className="flex justify-between items-center p-3 bg-slate-800/50 rounded-lg">
                      <span className={`font-bold ${topic.sentiment === 'Negative' ? 'text-red-400' : 'text-blue-400'}`}>
                        {topic.trend}
                      </span>
                      <span className="text-xs text-slate-400">{topic.mentions.toLocaleString()} Mentions</span>
                  </li>
                ))}
                {trendingTopics.length === 0 && (
                  <li className="text-slate-500 text-sm">Gathering crowd buzz...</li>
                )}
            </ul>
        </div>
      </div>
    </div>
  );
}
