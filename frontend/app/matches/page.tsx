'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { matchService } from '../../lib/api';

type Match = {
  id: number;
  matchId: string;
  team1: string;
  team2: string;
  team1Score: string;
  team2Score: string;
  status: string;
  result?: string;
};

export default function MatchesPage() {
  const [activeTab, setActiveTab] = useState<'live' | 'upcoming' | 'completed'>('live');
  const [liveMatches, setLiveMatches] = useState<Match[]>([]);
  const [upcomingMatches, setUpcomingMatches] = useState<Match[]>([]);
  const [completedMatches, setCompletedMatches] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchMatches = async () => {
      setLoading(true);
      try {
        const [liveRes, upcomingRes, historyRes] = await Promise.all([
          matchService.getLiveMatches(),
          matchService.getUpcomingMatches(),
          matchService.getMatchHistory(10),
        ]);
        setLiveMatches(liveRes.data);
        setUpcomingMatches(upcomingRes.data);
        setCompletedMatches(historyRes.data);
      } catch (error) {
        console.error('Failed to fetch matches', error);
      } finally {
        setLoading(false);
      }
    };

    fetchMatches();
  }, []);

  const getCurrentMatches = () => {
    switch (activeTab) {
      case 'live':
        return liveMatches;
      case 'upcoming':
        return upcomingMatches;
      case 'completed':
        return completedMatches;
      default:
        return [];
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Matches</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-800">
          {(['live', 'upcoming', 'completed'] as const).map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-6 py-3 font-bold capitalize transition-colors relative ${
                activeTab === tab
                  ? 'text-blue-400'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {tab}
              {activeTab === tab && (
                <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-blue-400" />
              )}
            </button>
          ))}
        </div>

        {/* Loading State */}
        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <div
                key={i}
                className="bg-slate-900 rounded-xl p-6 border border-slate-800 animate-pulse"
              >
                <div className="h-6 bg-slate-800 rounded mb-4" />
                <div className="h-8 bg-slate-800 rounded mb-2" />
                <div className="h-8 bg-slate-800 rounded" />
              </div>
            ))}
          </div>
        )}

        {/* Matches Grid */}
        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {getCurrentMatches().length === 0 && (
              <div className="col-span-full text-center py-12 text-slate-500">
                No {activeTab} matches found
              </div>
            )}
            {getCurrentMatches().map((match) => (
              <Link
                key={match.id}
                href={`/matches/${match.matchId}`}
                className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-blue-500 transition-all hover:shadow-lg hover:shadow-blue-500/20 group"
              >
                {/* Status Badge */}
                <div className="flex justify-between items-center mb-4">
                  <span
                    className={`px-3 py-1 rounded-full text-xs font-bold ${
                      match.status === 'Live'
                        ? 'bg-red-500/20 text-red-400 animate-pulse'
                        : match.status === 'Upcoming'
                        ? 'bg-blue-500/20 text-blue-400'
                        : 'bg-green-500/20 text-green-400'
                    }`}
                  >
                    {match.status}
                  </span>
                  <svg
                    className="w-5 h-5 text-slate-600 group-hover:text-blue-400 transition-colors"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </div>

                {/* Teams */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white">{match.team1}</span>
                    <span className="text-2xl font-bold text-blue-400">
                      {match.team1Score}
                    </span>
                  </div>
                  <div className="flex justify-between items-center">
                    <span className="font-bold text-white">{match.team2}</span>
                    <span className="text-2xl font-bold text-blue-400">
                      {match.team2Score}
                    </span>
                  </div>
                </div>

                {/* Result */}
                {match.result && (
                  <div className="mt-4 pt-4 border-t border-slate-800">
                    <p className="text-sm text-slate-400">{match.result}</p>
                  </div>
                )}
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
