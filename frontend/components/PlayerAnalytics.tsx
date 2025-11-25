import React from 'react';
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';

interface PlayerAnalyticsProps {
  data: Array<{
    playerName: string;
    runs: number;
    balls: number;
  }>;
}

const PlayerAnalytics: React.FC<PlayerAnalyticsProps> = ({ data }) => {
  const chartData = data.map((player) => ({
    name: player.playerName,
    runs: player.runs,
    balls: player.balls,
  }));

  return (
    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
      <h3 className="text-xl font-bold text-white mb-4">Top Performers</h3>
      <div className="h-[200px] w-full">
        {chartData.length === 0 ? (
          <div className="h-full flex items-center justify-center text-slate-500 text-sm">
            Loading player insights...
          </div>
        ) : (
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} layout="vertical">
              <XAxis type="number" hide />
              <YAxis dataKey="name" type="category" stroke="#94a3b8" fontSize={12} tickLine={false} axisLine={false} width={60} />
              <Tooltip
                cursor={{ fill: '#334155' }}
                contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
              />
              <Bar dataKey="runs" fill="#3b82f6" radius={[0, 4, 4, 0]} barSize={20}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={index === 0 ? '#ef4444' : '#3b82f6'} />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        )}
      </div>
    </div>
  );
};

export default PlayerAnalytics;
