'use client';

import React, { useState } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Calendar, Clock, Sparkles, Filter, ExternalLink, Bell, CheckCircle2, Download } from 'lucide-react';

export default function EventsPage() {
  const { contests, toggleContestRegistration, toggleContestReminder } = useDeveloperStore();
  const [filterDifficulty, setFilterDifficulty] = useState<string>('All');

  const filteredContests = filterDifficulty === 'All'
    ? contests
    : contests.filter(c => c.difficulty === filterDifficulty);

  // Helper to generate Google Calendar URL
  const getGoogleCalendarUrl = (title: string, startTimeIso: string, durationMinutes: number) => {
    const start = new Date(startTimeIso);
    const end = new Date(start.getTime() + durationMinutes * 60 * 1000);
    const formatDateStr = (d: Date) => d.toISOString().replace(/-|:|\.\d\d\d/g, '');
    return `https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(title)}&dates=${formatDateStr(start)}/${formatDateStr(end)}&details=Participate+in+coding+contest`;
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Calendar className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Smart Upcoming Contest & Event Engine</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Aggregated schedule of upcoming competitive coding contests, hackathons, and developer events with countdown timers and 1-click Google/Apple Calendar sync.
          </p>
        </div>

        {/* Filter buttons */}
        <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs">
          {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
            <button
              key={diff}
              onClick={() => setFilterDifficulty(diff)}
              className={`px-3 py-1 rounded-xl font-medium transition-all ${
                filterDifficulty === diff ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
              }`}
            >
              {diff}
            </button>
          ))}
        </div>
      </div>

      {/* Contests List */}
      <div className="space-y-3">
        {filteredContests.map((c) => {
          const googleCalUrl = getGoogleCalendarUrl(c.title, c.startTime, c.durationMinutes);
          const startDate = new Date(c.startTime);

          return (
            <div
              key={c.id}
              className="glass-panel p-5 rounded-2xl border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-900/60"
            >
              {/* Event Info */}
              <div className="space-y-2 max-w-xl">
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="text-xs font-mono font-bold px-2.5 py-0.5 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                    {c.platform}
                  </span>
                  <span className={`text-xs font-mono font-bold px-2.5 py-0.5 rounded-full ${
                    c.difficulty === 'Hard' ? 'bg-rose-500/10 text-rose-400 border border-rose-500/20' : 'bg-emerald-500/10 text-emerald-400 border border-emerald-500/20'
                  }`}>
                    {c.difficulty}
                  </span>
                  {c.priority === 'High' && (
                    <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20">
                      High Priority
                    </span>
                  )}
                </div>

                <h3 className="text-lg font-extrabold text-white">{c.title}</h3>

                <p className="text-xs text-slate-300 flex items-center gap-3 font-mono">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-indigo-400" />
                    {startDate.toLocaleDateString()} at {startDate.toLocaleTimeString()}
                  </span>
                  <span>Duration: {c.durationMinutes} mins</span>
                </p>

                {c.aiRecommendedReason && (
                  <div className="flex items-center gap-1.5 text-xs text-purple-300 bg-purple-950/40 px-3 py-1 rounded-xl border border-purple-500/20">
                    <Sparkles className="w-3.5 h-3.5 text-purple-400 shrink-0" />
                    <span>AI Note: {c.aiRecommendedReason}</span>
                  </div>
                )}
              </div>

              {/* Actions */}
              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={() => toggleContestRegistration(c.id)}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                    c.isRegistered
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-glow-accent'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>{c.isRegistered ? 'Registered' : 'Register'}</span>
                </button>

                <a
                  href={googleCalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700 flex items-center gap-1.5"
                  title="Add to Google Calendar"
                >
                  <Calendar className="w-3.5 h-3.5 text-indigo-400" />
                  <span>Google Cal</span>
                </a>

                <a
                  href={c.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white border border-slate-700"
                  title="Open Official Platform Page"
                >
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>

            </div>
          );
        })}
      </div>

    </div>
  );
}
