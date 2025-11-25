import React from 'react';

interface Commentary {
  id: number;
  text: string;
  sentiment: string;
  timestamp: string;
}

interface CommentaryFeedProps {
  commentary: Commentary[];
}

const CommentaryFeed: React.FC<CommentaryFeedProps> = ({ commentary }) => {
  return (
    <div className="bg-slate-900 rounded-xl p-6 border border-slate-800 h-[400px] overflow-y-auto custom-scrollbar">
      <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
        <span className="w-2 h-2 bg-green-500 rounded-full"></span>
        Live Commentary
      </h3>
      <div className="space-y-4">
        {commentary.map((item) => (
          <div key={item.id} className="border-l-2 border-blue-500 pl-4 py-1">
            <div className="flex justify-between items-start">
              <p className="text-slate-300 text-sm leading-relaxed">{item.text}</p>
              <span className={`text-[10px] px-2 py-0.5 rounded uppercase font-bold ml-2 ${
                item.sentiment === 'Positive' ? 'bg-green-900/50 text-green-400' :
                item.sentiment === 'Negative' ? 'bg-red-900/50 text-red-400' :
                'bg-gray-800 text-gray-400'
              }`}>
                {item.sentiment}
              </span>
            </div>
            <span className="text-xs text-slate-600 mt-1 block">{new Date(item.timestamp).toLocaleTimeString()}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CommentaryFeed;
