'use client';

import React, { useEffect, useState } from 'react';
import PlayerAnalytics from '../../components/PlayerAnalytics';
import api from '../../lib/api';

export default function AnalysisPage() {
  const [topPlayers, setTopPlayers] = useState<any[]>([]);

  useEffect(() => {
    const fetchPerformances = async () => {
      try {
        const response = await api.get('/match/top-performers');
        setTopPlayers(response.data);
      } catch (error) {
        console.error('Failed to load player performances', error);
      }
    };

    fetchPerformances();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Deep Dive Analysis</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <PlayerAnalytics data={topPlayers} />
        <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h3 className="text-xl font-bold text-white mb-4">Ball Tracking</h3>
            <div className="h-64 flex items-center justify-center bg-slate-800/50 rounded-lg border border-slate-700 border-dashed">
                <span className="text-slate-500">Pitch Map Visualization Placeholder</span>
            </div>
        </div>
      </div>
    </div>
  );
}
