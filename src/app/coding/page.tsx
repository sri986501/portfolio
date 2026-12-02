'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Code2, Trophy, Award, Flame, Target, BarChart2 } from 'lucide-react';
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, PieChart, Pie, Cell } from 'recharts';

export default function CodingPage() {
  const { codingStats } = useDeveloperStore();

  const difficultyData = [
    { name: 'Easy', value: codingStats.problemsSolved.easy, color: '#10b981' },
    { name: 'Medium', value: codingStats.problemsSolved.medium, color: '#6366f1' },
    { name: 'Hard', value: codingStats.problemsSolved.hard, color: '#f43f5e' }
  ];

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Code2 className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Live Coding Platform Analytics</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Aggregated competitive coding performance across LeetCode, Codeforces, CodeChef, and GeeksforGeeks.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-4 py-2 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold">
            Total Solved: {codingStats.problemsSolved.total} Problems
          </div>
        </div>
      </div>

      {/* Metric Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Rating Peak</span>
          <p className="text-2xl font-black text-white font-mono">{codingStats.rating}</p>
          <p className="text-[11px] text-indigo-400 font-mono">Max: {codingStats.maxRating}</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Global Rank</span>
          <p className="text-2xl font-black text-emerald-400 font-mono">#{codingStats.globalRank}</p>
          <p className="text-[11px] text-slate-400">Top 4.2% Worldwide</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Rank Status</span>
          <p className="text-lg font-black text-amber-400">{codingStats.rank}</p>
          <p className="text-[11px] text-slate-400">Knight Candidate</p>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Contests Attended</span>
          <p className="text-2xl font-black text-purple-400 font-mono">38</p>
          <p className="text-[11px] text-emerald-400 font-mono">+6 contests this quarter</p>
        </div>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        <div className="lg:col-span-2 glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <BarChart2 className="w-4 h-4 text-indigo-400" />
            <span>Contest Rating Progression Curve</span>
          </h3>

          <div className="h-64 w-full pt-4">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={codingStats.ratingHistory}>
                <defs>
                  <linearGradient id="ratingGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#6366f1" stopOpacity={0.4}/>
                    <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <XAxis dataKey="date" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} domain={['dataMin - 100', 'dataMax + 100']} />
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
                <Area type="monotone" dataKey="rating" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#ratingGrad)" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 flex flex-col justify-between">
          <h3 className="text-sm font-bold text-white">Difficulty Breakdown</h3>
          <div className="h-44 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={difficultyData} innerRadius={40} outerRadius={65} paddingAngle={4} dataKey="value">
                  {difficultyData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
                <Tooltip contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', fontSize: '12px' }} />
              </PieChart>
            </ResponsiveContainer>
          </div>
          <div className="space-y-1 font-mono text-xs border-t border-slate-800 pt-2">
            <div className="flex justify-between text-emerald-400"><span>Easy</span><span>{codingStats.problemsSolved.easy}</span></div>
            <div className="flex justify-between text-indigo-400"><span>Medium</span><span>{codingStats.problemsSolved.medium}</span></div>
            <div className="flex justify-between text-rose-400"><span>Hard</span><span>{codingStats.problemsSolved.hard}</span></div>
          </div>
        </div>

      </div>

    </div>
  );
}
