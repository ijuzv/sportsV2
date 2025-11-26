'use client';

import React, { useEffect, useState } from 'react';
import PlayerAnalytics from '../../components/PlayerAnalytics';
import { matchService, playerService } from '../../lib/api';

export default function AnalysisPage() {
  const [topPlayers, setTopPlayers] = useState<any[]>([]);
  const [teamStats, setTeamStats] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [performersRes, summaryRes] = await Promise.all([
          matchService.getTopPerformers(),
          matchService.getSummary(),
        ]);
        setTopPlayers(performersRes.data);
        setTeamStats(summaryRes.data);
      } catch (error) {
        console.error('Failed to load analysis data', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Deep Dive Analysis</h1>
          <p className="text-slate-400">
            Comprehensive statistics, trends, and performance insights
          </p>
        </div>

        {/* Team Comparison */}
        {teamStats && (
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 mb-6">
            <h2 className="text-2xl font-bold text-white mb-6">Current Match</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              <div className="text-center">
                <h3 className="text-3xl font-bold text-blue-400 mb-2">
                  {teamStats.team1}
                </h3>
                <p className="text-5xl font-bold text-white mb-2">
                  {teamStats.team1Score}
                </p>
                <span className="px-4 py-2 bg-blue-500/20 text-blue-400 rounded-full text-sm font-bold">
                  Team 1
                </span>
              </div>
              <div className="text-center">
                <h3 className="text-3xl font-bold text-green-400 mb-2">
                  {teamStats.team2}
                </h3>
                <p className="text-5xl font-bold text-white mb-2">
                  {teamStats.team2Score}
                </p>
                <span className="px-4 py-2 bg-green-500/20 text-green-400 rounded-full text-sm font-bold">
                  Team 2
                </span>
              </div>
            </div>
            {teamStats.result && (
              <div className="mt-6 pt-6 border-t border-slate-800 text-center">
                <p className="text-lg text-slate-300">{teamStats.result}</p>
              </div>
            )}
          </div>
        )}

        {/* Player Analytics and Pitch Map */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <PlayerAnalytics data={topPlayers} />
          
          {/* Pitch Map Visualization */}
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-4">Pitch Map</h3>
            <div className="aspect-square bg-gradient-to-br from-green-900/20 to-green-800/20 rounded-lg border-2 border-green-700/30 relative overflow-hidden">
              {/* Cricket Pitch */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-1/3 h-full bg-green-700/10 border-x-2 border-green-600/30" />
              </div>
              {/* Stumps */}
              <div className="absolute top-1/4 left-1/2 transform -translate-x-1/2 w-2 h-8 bg-yellow-500/60" />
              <div className="absolute bottom-1/4 left-1/2 transform -translate-x-1/2 w-2 h-8 bg-yellow-500/60" />
              {/* Heat zones (mock data) */}
              <div className="absolute top-1/3 right-1/4 w-16 h-16 bg-red-500/40 rounded-full blur-xl" />
              <div className="absolute bottom-1/3 left-1/4 w-20 h-20 bg-orange-500/30 rounded-full blur-xl" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-yellow-500/20 rounded-full blur-xl" />
            </div>
            <p className="text-sm text-slate-400 mt-4 text-center">
              Scoring zones heatmap
            </p>
          </div>
        </div>

        {/* Performance Trends */}
        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
          <h3 className="text-xl font-bold text-white mb-4">Performance Trends</h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="text-3xl font-bold text-blue-400 mb-2">156</div>
              <div className="text-sm text-slate-400">Average Score</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="text-3xl font-bold text-green-400 mb-2">8.2</div>
              <div className="text-sm text-slate-400">Run Rate</div>
            </div>
            <div className="text-center p-4 bg-slate-800/50 rounded-lg">
              <div className="text-3xl font-bold text-purple-400 mb-2">12</div>
              <div className="text-sm text-slate-400">Boundaries/Match</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
