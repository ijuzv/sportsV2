'use client';

import React, { useEffect, useState } from 'react';
import { multimediaService } from '../../lib/api';

type Highlight = {
  id: string;
  title: string;
  description: string;
  thumbnail: string;
  videoUrl: string;
  duration: string;
  views: number;
  matchId: string;
};

type Photo = {
  id: string;
  title: string;
  url: string;
  photographer: string;
  likes: number;
  matchId: string;
};

type Poll = {
  id: string;
  question: string;
  options: Array<{ id: string; text: string; votes: number }>;
  totalVotes: number;
  active: boolean;
};

export default function MultimediaPage() {
  const [activeTab, setActiveTab] = useState<'highlights' | 'photos' | 'polls'>('highlights');
  const [highlights, setHighlights] = useState<Highlight[]>([]);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [polls, setPolls] = useState<Poll[]>([]);
  const [loading, setLoading] = useState(true);
  const [votedPolls, setVotedPolls] = useState<Set<string>>(new Set());

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const [highlightsRes, photosRes, pollsRes] = await Promise.all([
          multimediaService.getHighlights(),
          multimediaService.getPhotos(),
          multimediaService.getPolls(),
        ]);
        setHighlights(highlightsRes.data);
        setPhotos(photosRes.data);
        setPolls(pollsRes.data);
      } catch (error) {
        console.error('Failed to fetch multimedia', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleVote = async (pollId: string, optionId: string) => {
    try {
      await multimediaService.votePoll(pollId, optionId);
      setVotedPolls(new Set(votedPolls).add(pollId));
      // Refresh polls
      const pollsRes = await multimediaService.getPolls();
      setPolls(pollsRes.data);
    } catch (error) {
      console.error('Failed to vote', error);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-white mb-8">Multimedia Hub</h1>

        {/* Tabs */}
        <div className="flex gap-4 mb-8 border-b border-slate-800">
          {(['highlights', 'photos', 'polls'] as const).map((tab) => (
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

        {/* Highlights Tab */}
        {activeTab === 'highlights' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {highlights.map((highlight) => (
              <div
                key={highlight.id}
                className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-blue-500 transition-all group cursor-pointer"
              >
                <div className="relative aspect-video bg-slate-800 flex items-center justify-center">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                  <svg
                    className="w-16 h-16 text-white/80 group-hover:scale-110 transition-transform"
                    fill="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path d="M8 5v14l11-7z" />
                  </svg>
                  <span className="absolute bottom-2 right-2 px-2 py-1 bg-black/80 rounded text-xs font-bold">
                    {highlight.duration}
                  </span>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-white mb-1">{highlight.title}</h3>
                  <p className="text-sm text-slate-400 mb-3">{highlight.description}</p>
                  <div className="flex justify-between items-center text-xs text-slate-500">
                    <span>{highlight.views.toLocaleString()} views</span>
                    <span>{highlight.matchId}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Photos Tab */}
        {activeTab === 'photos' && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {photos.map((photo) => (
              <div
                key={photo.id}
                className="bg-slate-900 rounded-xl overflow-hidden border border-slate-800 hover:border-blue-500 transition-all group cursor-pointer"
              >
                <div className="relative aspect-square bg-slate-800 flex items-center justify-center">
                  <svg
                    className="w-16 h-16 text-slate-700"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
                    />
                  </svg>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-white mb-1">{photo.title}</h3>
                  <p className="text-sm text-slate-400 mb-3">by {photo.photographer}</p>
                  <div className="flex items-center gap-2 text-sm text-red-400">
                    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 21.35l-1.45-1.32C5.4 15.36 2 12.28 2 8.5 2 5.42 4.42 3 7.5 3c1.74 0 3.41.81 4.5 2.09C13.09 3.81 14.76 3 16.5 3 19.58 3 22 5.42 22 8.5c0 3.78-3.4 6.86-8.55 11.54L12 21.35z" />
                    </svg>
                    <span>{photo.likes.toLocaleString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Polls Tab */}
        {activeTab === 'polls' && (
          <div className="max-w-3xl mx-auto space-y-6">
            {polls.map((poll) => (
              <div
                key={poll.id}
                className="bg-slate-900 rounded-xl p-6 border border-slate-800"
              >
                <h3 className="text-xl font-bold text-white mb-4">{poll.question}</h3>
                <div className="space-y-3">
                  {poll.options.map((option) => {
                    const percentage = poll.totalVotes > 0
                      ? (option.votes / poll.totalVotes) * 100
                      : 0;
                    const hasVoted = votedPolls.has(poll.id);

                    return (
                      <button
                        key={option.id}
                        onClick={() => !hasVoted && handleVote(poll.id, option.id)}
                        disabled={hasVoted}
                        className="w-full text-left relative overflow-hidden rounded-lg border border-slate-700 hover:border-blue-500 transition-all disabled:cursor-not-allowed disabled:hover:border-slate-700"
                      >
                        <div
                          className="absolute inset-0 bg-blue-500/20 transition-all duration-500"
                          style={{ width: `${percentage}%` }}
                        />
                        <div className="relative px-4 py-3 flex justify-between items-center">
                          <span className="font-bold text-white">{option.text}</span>
                          <span className="text-sm text-slate-400">
                            {hasVoted && `${percentage.toFixed(1)}% (${option.votes})`}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
                <div className="mt-4 text-sm text-slate-500">
                  {poll.totalVotes.toLocaleString()} total votes
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
