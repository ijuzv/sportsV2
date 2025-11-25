import React from 'react';

const MultimediaHub: React.FC = () => {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 relative group overflow-hidden cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
        <img src="https://placehold.co/600x400/1e293b/475569?text=Match+Highlights" alt="Highlights" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute bottom-4 left-4 z-20">
          <span className="bg-red-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">Video</span>
          <h4 className="text-white font-bold mt-1">Match Highlights: 1st Innings</h4>
        </div>
      </div>
      <div className="bg-slate-900 rounded-xl p-4 border border-slate-800 relative group overflow-hidden cursor-pointer">
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent z-10"></div>
        <img src="https://placehold.co/600x400/1e293b/475569?text=Fan+Gallery" alt="Gallery" className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" />
        <div className="absolute bottom-4 left-4 z-20">
          <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded uppercase">Gallery</span>
          <h4 className="text-white font-bold mt-1">Fan Moments</h4>
        </div>
      </div>
    </div>
  );
};

export default MultimediaHub;
