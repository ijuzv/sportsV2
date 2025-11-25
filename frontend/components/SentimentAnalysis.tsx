import React from 'react';
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';

interface SentimentData {
  time: string;
  positive: number;
  negative: number;
}

interface SentimentAnalysisProps {
  data: SentimentData[];
}

const SentimentAnalysis: React.FC<SentimentAnalysisProps> = ({ data }) => {
  return (
    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
      <h3 className="text-xl font-bold text-white mb-4">Social Sentiment Trend</h3>
      <div className="h-[200px] w-full">
        <ResponsiveContainer width="100%" height="100%">
          <LineChart data={data}>
            <XAxis dataKey="time" stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
            <YAxis stroke="#64748b" fontSize={10} tickLine={false} axisLine={false} />
            <Tooltip 
              contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px' }}
              itemStyle={{ color: '#e2e8f0' }}
            />
            <Line type="monotone" dataKey="positive" stroke="#4ade80" strokeWidth={2} dot={false} />
            <Line type="monotone" dataKey="negative" stroke="#f87171" strokeWidth={2} dot={false} />
          </LineChart>
        </ResponsiveContainer>
      </div>
      <div className="flex gap-4 mt-4 justify-center">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-green-400"></span>
          <span className="text-xs text-slate-400">Positive</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-red-400"></span>
          <span className="text-xs text-slate-400">Negative</span>
        </div>
      </div>
    </div>
  );
};

export default SentimentAnalysis;
