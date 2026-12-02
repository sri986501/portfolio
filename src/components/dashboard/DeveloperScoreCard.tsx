'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Trophy, TrendingUp, Award, Code2, GitBranch, Flame, ShieldCheck } from 'lucide-react';

export const DeveloperScoreCard: React.FC = () => {
  const { user } = useDeveloperStore();

  const categories = [
    { name: 'GitHub Activity', score: 94, max: 100, color: 'bg-indigo-500' },
    { name: 'Competitive Coding', score: 88, max: 100, color: 'bg-emerald-500' },
    { name: 'Project Quality', score: 92, max: 100, color: 'bg-purple-500' },
    { name: 'Open Source PRs', score: 84, max: 100, color: 'bg-cyan-500' },
    { name: 'Learning Consistency', score: 96, max: 100, color: 'bg-amber-500' }
  ];

  return (
    <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600/20 border border-indigo-500/30 flex items-center justify-center text-indigo-400">
            <Trophy className="w-6 h-6" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-extrabold text-white">Developer DNA Score</h2>
              <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                +14 pts this month
              </span>
            </div>
            <p className="text-xs text-slate-400">Aggregated rating computed across commits, contest ratings, open source, & projects.</p>
          </div>
        </div>

        <div className="text-left sm:text-right">
          <span className="text-3xl font-black text-white font-mono tracking-tight">{user.developerScore}</span>
          <span className="text-xs text-slate-400 block font-mono">/ 1000 Total Score</span>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 pt-2">
        {categories.map((cat, idx) => (
          <div key={idx} className="p-3 rounded-2xl bg-slate-900/60 border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-xs">
              <span className="text-slate-400 font-medium truncate">{cat.name}</span>
              <span className="font-mono font-bold text-white">{cat.score}</span>
            </div>
            <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
              <div className={`h-full ${cat.color} rounded-full`} style={{ width: `${cat.score}%` }}></div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
