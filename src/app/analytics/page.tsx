'use client';

import React from 'react';
import { BarChart3, Eye, Download, Globe, MousePointer } from 'lucide-react';

export default function AnalyticsPage() {
  return (
    <div className="space-y-6 font-sans">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Portfolio Visitor & Platform Telemetry</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time session telemetry, resume download counts, geographical visitor distribution, and top viewed project case studies.
          </p>
        </div>

        <div className="px-4 py-2 rounded-2xl bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-mono font-bold">
          30-Day Sessions: 1,420
        </div>
      </div>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Total Pageviews</span>
          <p className="text-2xl font-black text-white font-mono">5,840</p>
          <p className="text-[11px] text-emerald-400 font-mono">+18% growth this month</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Unique Visitors</span>
          <p className="text-2xl font-black text-white font-mono">1,120</p>
          <p className="text-[11px] text-slate-400 font-mono">Avg Session: 3m 45s</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Resume Downloads</span>
          <p className="text-2xl font-black text-purple-400 font-mono">248</p>
          <p className="text-[11px] text-purple-300 font-mono">PDF & JSON exports</p>
        </div>
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-xs font-mono text-slate-400">Recruiter Clicks</span>
          <p className="text-2xl font-black text-emerald-400 font-mono">142</p>
          <p className="text-[11px] text-slate-400 font-mono">LinkedIn / Email referrals</p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white">Top Traffic Sources</h3>
          <div className="space-y-2 text-xs font-mono">
            <div className="flex justify-between text-slate-300"><span>GitHub Profile</span><span className="text-indigo-400 font-bold">45%</span></div>
            <div className="flex justify-between text-slate-300"><span>LinkedIn Posts</span><span className="text-indigo-400 font-bold">28%</span></div>
            <div className="flex justify-between text-slate-300"><span>LeetCode Profile</span><span className="text-indigo-400 font-bold">14%</span></div>
            <div className="flex justify-between text-slate-300"><span>Direct Search</span><span className="text-indigo-400 font-bold">13%</span></div>
          </div>
        </div>

        <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
          <h3 className="text-sm font-bold text-white">Geographical Distribution</h3>
          <div className="space-y-2 text-xs font-mono">
            <div className="flex justify-between text-slate-300"><span>India 🇮🇳</span><span className="text-emerald-400 font-bold">52%</span></div>
            <div className="flex justify-between text-slate-300"><span>United States 🇺🇸</span><span className="text-emerald-400 font-bold">24%</span></div>
            <div className="flex justify-between text-slate-300"><span>Germany 🇩🇪</span><span className="text-emerald-400 font-bold">12%</span></div>
            <div className="flex justify-between text-slate-300"><span>United Kingdom 🇬🇧</span><span className="text-emerald-400 font-bold">10%</span></div>
          </div>
        </div>
      </div>
    </div>
  );
}
