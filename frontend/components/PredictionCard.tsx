import React from 'react';

interface PredictionCardProps {
  prediction: {
    winningTeam: string;
    probability: number;
    factors: string[];
  };
}

const PredictionCard: React.FC<PredictionCardProps> = ({ prediction }) => {
  if (!prediction) return null;

  const percentage = Math.round(prediction.probability * 100);

  return (
    <div className="bg-gradient-to-br from-indigo-900 to-purple-900 rounded-xl p-6 border border-indigo-700/50 shadow-lg">
      <div className="flex justify-between items-start mb-4">
        <div>
          <h3 className="text-white font-bold text-lg">AI Win Predictor</h3>
          <p className="text-indigo-300 text-xs">Based on live match data</p>
        </div>
        <div className="bg-white/10 px-3 py-1 rounded-full text-xs font-bold text-white">
          LIVE
        </div>
      </div>

      <div className="flex items-center justify-between mb-6">
        <div className="text-center">
          <span className="text-4xl font-black text-white">{percentage}%</span>
          <p className="text-indigo-200 text-sm mt-1">{prediction.winningTeam}</p>
        </div>
        <div className="h-16 w-px bg-indigo-500/30"></div>
        <div className="text-right">
          <span className="text-4xl font-black text-slate-400">{100 - percentage}%</span>
          <p className="text-slate-500 text-sm mt-1">Opponent</p>
        </div>
      </div>

      <div className="space-y-2">
        <p className="text-xs font-bold text-indigo-300 uppercase tracking-wider">Key Factors</p>
        <div className="flex flex-wrap gap-2">
          {prediction.factors.map((factor, i) => (
            <span key={i} className="text-xs bg-indigo-800/50 text-indigo-200 px-2 py-1 rounded border border-indigo-700/50">
              {factor}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};

export default PredictionCard;
