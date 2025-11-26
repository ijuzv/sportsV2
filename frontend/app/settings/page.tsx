'use client';

import React, { useEffect, useState } from 'react';
import { userPreferencesService } from '../../lib/api';

const USER_ID = 'demo-user';
const STYLES = ['technical', 'excited', 'comic'];
const TEAMS = ['Australia', 'England', 'India', 'Pakistan', 'New Zealand', 'South Africa'];
const HEROES = ['Spider-Man', 'Batman', 'Iron Man', 'Wonder Woman', 'Superman', 'Black Panther'];
const MUSIC_GENRES = ['Rock', 'Pop', 'Hip Hop', 'Classical', 'Jazz', 'Electronic'];

export default function SettingsPage() {
  const [favoriteTeam, setFavoriteTeam] = useState('Australia');
  const [commentaryStyle, setCommentaryStyle] = useState('technical');
  const [favoriteHero, setFavoriteHero] = useState('Spider-Man');
  const [musicGenre, setMusicGenre] = useState('Rock');
  const [notifications, setNotifications] = useState(true);
  const [theme, setTheme] = useState('dark');
  const [status, setStatus] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const loadPreferences = async () => {
      try {
        const response = await userPreferencesService.get(USER_ID);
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
      await userPreferencesService.update(USER_ID, { favoriteTeam, commentaryStyle });
      setStatus('✓ Preferences saved successfully!');
      setTimeout(() => setStatus(null), 3000);
    } catch (error) {
      console.error('Failed to update preferences', error);
      setStatus('✗ Could not save preferences. Please try again.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Personalization</h1>
          <p className="text-slate-400">
            Customize your experience with personalized commentary and preferences
          </p>
        </div>

        <div className="space-y-6">
          {/* Cricket Preferences */}
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span>🏏</span> Cricket Preferences
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-3">
                  Favorite Team
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {TEAMS.map((team) => (
                    <button
                      key={team}
                      onClick={() => setFavoriteTeam(team)}
                      className={`p-3 rounded-lg border-2 font-bold text-center transition-all ${
                        favoriteTeam === team
                          ? 'bg-blue-600 border-blue-400 text-white'
                          : 'bg-slate-800 border-transparent text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {team}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-400 mb-3">
                  Commentary Style
                </label>
                <div className="grid grid-cols-3 gap-4">
                  {STYLES.map((style) => (
                    <button
                      key={style}
                      onClick={() => setCommentaryStyle(style)}
                      className={`p-4 rounded-lg border-2 font-bold text-center capitalize transition-all ${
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
            </div>
          </div>

          {/* Personal Interests */}
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span>⭐</span> Personal Interests
            </h2>
            
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-bold text-slate-400 mb-3">
                  Favorite Superhero
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {HEROES.map((hero) => (
                    <button
                      key={hero}
                      onClick={() => setFavoriteHero(hero)}
                      className={`p-3 rounded-lg border-2 font-bold text-center transition-all ${
                        favoriteHero === hero
                          ? 'bg-purple-600 border-purple-400 text-white'
                          : 'bg-slate-800 border-transparent text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {hero}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-sm font-bold text-slate-400 mb-3">
                  Music Genre
                </label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {MUSIC_GENRES.map((genre) => (
                    <button
                      key={genre}
                      onClick={() => setMusicGenre(genre)}
                      className={`p-3 rounded-lg border-2 font-bold text-center transition-all ${
                        musicGenre === genre
                          ? 'bg-green-600 border-green-400 text-white'
                          : 'bg-slate-800 border-transparent text-slate-300 hover:border-slate-600'
                      }`}
                    >
                      {genre}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* App Settings */}
          <div className="bg-slate-900 rounded-xl p-6 border border-slate-800">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <span>⚙️</span> App Settings
            </h2>
            
            <div className="space-y-4">
              <div className="flex justify-between items-center p-4 bg-slate-800/50 rounded-lg">
                <div>
                  <h3 className="font-bold text-white">Push Notifications</h3>
                  <p className="text-sm text-slate-400">Get notified about live matches</p>
                </div>
                <button
                  onClick={() => setNotifications(!notifications)}
                  className={`relative w-14 h-8 rounded-full transition-colors ${
                    notifications ? 'bg-blue-600' : 'bg-slate-700'
                  }`}
                >
                  <div
                    className={`absolute top-1 w-6 h-6 bg-white rounded-full transition-transform ${
                      notifications ? 'translate-x-7' : 'translate-x-1'
                    }`}
                  />
                </button>
              </div>

              <div className="flex justify-between items-center p-4 bg-slate-800/50 rounded-lg">
                <div>
                  <h3 className="font-bold text-white">Theme</h3>
                  <p className="text-sm text-slate-400">Dark mode is currently active</p>
                </div>
                <span className="px-4 py-2 bg-slate-700 text-slate-300 rounded-lg font-bold">
                  Dark
                </span>
              </div>
            </div>
          </div>

          {/* Status Message */}
          {status && (
            <div className={`p-4 rounded-lg text-center font-bold ${
              status.startsWith('✓') 
                ? 'bg-green-500/20 text-green-400 border border-green-500/30' 
                : 'bg-red-500/20 text-red-400 border border-red-500/30'
            }`}>
              {status}
            </div>
          )}

          {/* Save Button */}
          <button
            onClick={handleSave}
            disabled={isSaving}
            className="w-full bg-gradient-to-r from-blue-600 to-blue-500 hover:from-blue-500 hover:to-blue-400 disabled:opacity-50 disabled:cursor-not-allowed text-white font-bold py-4 rounded-lg transition-all shadow-lg hover:shadow-blue-500/50"
          >
            {isSaving ? 'Saving...' : 'Save All Preferences'}
          </button>
        </div>
      </div>
    </div>
  );
}
