import React from 'react';

interface ScoreBoardProps {
  matchData: any;
}

const ScoreBoard: React.FC<ScoreBoardProps> = ({ matchData }) => {
  if (!matchData) return <div className="p-4 bg-gray-800 rounded-lg animate-pulse h-32"></div>;

  const { team1, team2, score1, score2, status, result } = matchData;

  return (
    <div className="bg-gradient-to-r from-blue-900 to-slate-900 p-6 rounded-xl shadow-2xl text-white border border-blue-700/30">
      <div className="flex justify-between items-center mb-4">
        <h2 className="text-sm font-bold tracking-widest uppercase text-blue-400">Live Match</h2>
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${status === 'LIVE' ? 'bg-red-600 animate-pulse' : 'bg-gray-600'}`}>
          {status}
        </span>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="text-center">
          <h3 className="text-2xl font-black">{team1}</h3>
          <p className="text-4xl font-bold mt-2 text-blue-300">{score1}</p>
        </div>
        
        <div className="text-center px-4">
          <span className="text-gray-400 text-sm">VS</span>
          {result === 'DRAW' && (
             <div className="mt-2 px-4 py-1 bg-yellow-600/20 text-yellow-400 border border-yellow-600/50 rounded text-xs font-bold">
               DRAW
             </div>
          )}
        </div>

        <div className="text-center">
          <h3 className="text-2xl font-black">{team2}</h3>
          <p className="text-4xl font-bold mt-2 text-blue-300">{score2}</p>
        </div>
      </div>
    </div>
  );
};

export default ScoreBoard;
