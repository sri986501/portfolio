'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Flame, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';

export const HeatmapCalendar: React.FC = () => {
  const { codingStats, user } = useDeveloperStore();

  const days = codingStats.submissionsHeatmap.slice(-140); // 20 weeks * 7 days

  return (
    <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2">
          <Flame className="w-5 h-5 text-amber-400" />
          <div>
            <h3 className="text-sm font-bold text-white">Live Activity Heatmap & Streak</h3>
            <p className="text-xs text-slate-400">Consolidated submissions from GitHub & Competitive Coding Platforms</p>
          </div>
        </div>

        <div className="flex items-center gap-3">
          <div className="px-3 py-1 rounded-xl bg-amber-500/10 border border-amber-500/20 text-amber-300 text-xs font-mono font-bold flex items-center gap-1">
            <span>{user.streakDays} Days Streak</span>
            <span>🔥</span>
          </div>
        </div>
      </div>

      <div className="overflow-x-auto pb-2">
        <div className="grid grid-rows-7 grid-flow-col gap-1.5 w-max">
          {days.map((day, idx) => {
            let bgClass = 'bg-slate-900 border-slate-800';
            if (day.count > 4) bgClass = 'bg-indigo-500 border-indigo-400 shadow-glow-accent';
            else if (day.count > 2) bgClass = 'bg-indigo-600/70 border-indigo-500/50';
            else if (day.count > 0) bgClass = 'bg-indigo-900/50 border-indigo-800/40';

            return (
              <div
                key={idx}
                title={`${day.date}: ${day.count} activities`}
                className={`w-3.5 h-3.5 rounded-sm border ${bgClass} transition-all hover:scale-125 cursor-pointer`}
              />
            );
          })}
        </div>
      </div>

      <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 pt-1 border-t border-slate-800/80">
        <span>Less</span>
        <div className="flex items-center gap-1">
          <span className="w-3 h-3 rounded-sm bg-slate-900 border border-slate-800"></span>
          <span className="w-3 h-3 rounded-sm bg-indigo-900/50 border border-indigo-800/40"></span>
          <span className="w-3 h-3 rounded-sm bg-indigo-600/70 border border-indigo-500/50"></span>
          <span className="w-3 h-3 rounded-sm bg-indigo-500 border border-indigo-400"></span>
        </div>
        <span>More</span>
      </div>
    </div>
  );
};
