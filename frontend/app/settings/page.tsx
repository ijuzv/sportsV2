'use client';

import React, { useEffect, useState } from 'react';
import api from '../../lib/api';

const USER_ID = 'demo-user';
const STYLES = ['technical', 'excited', 'comic'];

export default function SettingsPage() {
  const [favoriteTeam, setFavoriteTeam] = useState('Australia');
  const [commentaryStyle, setCommentaryStyle] = useState('technical');
  const [status, setStatus] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const response = await api.get(`/user-preferences/${USER_ID}`);
        setFavoriteTeam(response.data.favoriteTeam || 'Australia');
        setCommentaryStyle(response.data.commentaryStyle || 'technical');
      } catch (error) {
        console.error('Failed to load preferences', error);
      }
    };

    loadPreferences();
  }, []);

  const handleSave = async () => {
    setIsSaving(true);
    setStatus(null);
    try {
      await api.put(`/user-preferences/${USER_ID}`, { favoriteTeam, commentaryStyle });
      setStatus('Preferences updated successfully.');
    } catch (error) {
      console.error('Failed to update preferences', error);
      setStatus('Could not save preferences. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <h1 className="text-3xl font-bold text-white mb-6">Personalization</h1>
      <div className="max-w-2xl bg-slate-900 rounded-xl p-8 border border-slate-800">
        <div className="space-y-6">
            <div>
                <label className="block text-sm font-bold text-slate-400 mb-2">Favorite Team</label>
                <select
                  value={favoriteTeam}
                  onChange={(event) => setFavoriteTeam(event.target.value)}
                  className="w-full bg-slate-800 border border-slate-700 rounded-lg p-3 text-white focus:ring-2 focus:ring-blue-500 outline-none"
                >
                    <option>Australia</option>
                    <option>England</option>
                    <option>India</option>
                </select>
            </div>
            
            <div>
                <label className="block text-sm font-bold text-slate-400 mb-2">Commentary Style</label>
                <div className="grid grid-cols-3 gap-4">
                    {STYLES.map((style) => (
                      <button
                        key={style}
                        onClick={() => setCommentaryStyle(style)}
                        className={`p-4 rounded-lg border-2 font-bold text-center capitalize ${
                          commentaryStyle === style
                            ? 'bg-blue-600 border-blue-400 text-white'
                            : 'bg-slate-800 border-transparent text-slate-300 hover:border-slate-600'
                        }`}
                      >
                        {style}
                      </button>
                    ))}
                </div>
            </div>

            {status && <p className="text-sm text-slate-400">{status}</p>}

            <div className="pt-6 border-t border-slate-800">
                <button
                  onClick={handleSave}
                  disabled={isSaving}
                  className="w-full bg-green-600 hover:bg-green-500 disabled:opacity-50 text-white font-bold py-3 rounded-lg transition-colors"
                >
                    {isSaving ? 'Saving...' : 'Save Preferences'}
                </button>
            </div>
        </div>
      </div>
    </div>
  );
}
