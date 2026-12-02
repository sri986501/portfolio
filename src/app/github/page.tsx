'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { GitBranch, Star, GitFork, BookOpen, Flame, ExternalLink } from 'lucide-react';

export default function GithubPage() {
  const { githubAnalytics } = useDeveloperStore();

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <GitBranch className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Live GitHub Analytics</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time repository statistics, language breakdown, contribution frequency, and commit activity.
          </p>
        </div>

        <a
          href={`https://github.com/${githubAnalytics.username}`}
          target="_blank"
          rel="noreferrer"
          className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-mono font-bold flex items-center gap-1.5 shadow-glow-accent"
        >
          <span>@{githubAnalytics.username}</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Total Repositories</span>
          <p className="text-2xl font-black text-white font-mono">{githubAnalytics.totalRepos}</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Stars Earned</span>
          <p className="text-2xl font-black text-amber-400 font-mono">{githubAnalytics.totalStars} ★</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Total Commits (2026)</span>
          <p className="text-2xl font-black text-indigo-400 font-mono">{githubAnalytics.totalCommitsThisYear}</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Commit Streak</span>
          <p className="text-2xl font-black text-emerald-400 font-mono">{githubAnalytics.currentStreak} Days 🔥</p>
        </div>
      </div>

      {/* Language Breakdown */}
      <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
        <h3 className="text-sm font-bold text-white">Top Programming Languages</h3>
        <div className="w-full h-3 bg-slate-900 rounded-full overflow-hidden flex">
          {githubAnalytics.topLanguages.map((lang, idx) => (
            <div key={idx} className="h-full" style={{ width: `${lang.percentage}%`, backgroundColor: lang.color }} />
          ))}
        </div>
        <div className="flex flex-wrap gap-4 pt-2 text-xs font-mono">
          {githubAnalytics.topLanguages.map((lang, idx) => (
            <div key={idx} className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: lang.color }} />
              <span className="text-slate-200">{lang.name}</span>
              <span className="text-slate-400">{lang.percentage}%</span>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
}
