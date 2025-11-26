'use client';

import React, { useEffect, useState } from 'react';
import { predictionsService } from '../../lib/api';

type Prediction = {
  id: number;
  matchId: string;
  winningTeam: string;
  probability: number;
  factors: string[];
  createdAt: string;
};

export default function PredictionsPage() {
  const [predictions, setPredictions] = useState<Prediction[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchPredictions = async () => {
      try {
        const response = await predictionsService.getRecent();
        setPredictions(response.data);
      } catch (error) {
        console.error('Failed to fetch predictions', error);
      } finally {
        setLoading(false);
      }
    };

    fetchPredictions();
  }, []);

  return (
    <div className="min-h-screen bg-slate-950 text-slate-200 p-8">
      <div className="max-w-7xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-white mb-2">Match Predictions</h1>
          <p className="text-slate-400">
            AI-powered predictions with confidence scores and key factors
          </p>
        </div>

        {loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {[1, 2, 3, 4].map((i) => (
              <div
                key={i}
                className="bg-slate-900 rounded-xl p-6 border border-slate-800 animate-pulse"
              >
                <div className="h-6 bg-slate-800 rounded mb-4" />
                <div className="h-32 bg-slate-800 rounded mb-4" />
                <div className="h-4 bg-slate-800 rounded" />
              </div>
            ))}
          </div>
        )}

        {!loading && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {predictions.map((prediction) => (
              <div
                key={prediction.id}
                className="bg-slate-900 rounded-xl p-6 border border-slate-800 hover:border-blue-500 transition-all"
              >
                {/* Match ID */}
                <div className="mb-4">
                  <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">
                    {prediction.matchId}
                  </span>
                </div>

                {/* Prediction */}
                <div className="mb-6">
                  <h3 className="text-2xl font-bold text-white mb-2">
                    {prediction.winningTeam}
                  </h3>
                  <p className="text-slate-400">Predicted Winner</p>
                </div>

                {/* Confidence */}
                <div className="mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-bold text-slate-400">
                      Confidence
                    </span>
                    <span className="text-2xl font-bold text-green-400">
                      {(prediction.probability * 100).toFixed(0)}%
                    </span>
                  </div>
                  <div className="w-full bg-slate-800 rounded-full h-3 overflow-hidden">
                    <div
                      className="bg-gradient-to-r from-green-500 to-green-400 h-full rounded-full transition-all duration-1000"
                      style={{ width: `${prediction.probability * 100}%` }}
                    />
                  </div>
                </div>

                {/* Factors */}
                <div>
                  <h4 className="text-sm font-bold text-slate-400 mb-3">
                    Key Factors
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {prediction.factors.map((factor, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-blue-500/20 text-blue-400 rounded-full text-xs font-bold"
                      >
                        {factor}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Timestamp */}
                <div className="mt-4 pt-4 border-t border-slate-800">
                  <span className="text-xs text-slate-500">
                    Predicted {new Date(prediction.createdAt).toLocaleString()}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && predictions.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🔮</div>
            <h3 className="text-xl font-bold text-white mb-2">
              No Predictions Available
            </h3>
            <p className="text-slate-400">
              Check back soon for AI-powered match predictions
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
