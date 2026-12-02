'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Clock, Briefcase, GraduationCap, Trophy, Cpu, Star } from 'lucide-react';

export default function TimelinePage() {
  const { timeline } = useDeveloperStore();

  return (
    <div className="space-y-6 font-sans max-w-4xl">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800">
        <div className="flex items-center gap-2">
          <Clock className="w-6 h-6 text-indigo-400" />
          <h1 className="text-2xl font-black text-white">Career & Developer Timeline</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Chronological milestone log covering education, internships, major SaaS projects, hackathons, and GitHub achievements.
        </p>
      </div>

      <div className="space-y-6 relative before:absolute before:inset-0 before:left-6 before:w-0.5 before:bg-slate-800">
        {timeline.map((event) => (
          <div key={event.id} className="relative pl-12 flex items-start gap-4">
            <div className="absolute left-3 -translate-x-1/2 w-6 h-6 rounded-full bg-slate-900 border-2 border-indigo-500 flex items-center justify-center text-indigo-400 text-xs">
              •
            </div>
            <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-1 w-full bg-slate-900/60">
              <div className="flex items-center justify-between text-xs">
                <span className="font-mono text-indigo-400 font-bold">{event.date}</span>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">{event.category}</span>
              </div>
              <h3 className="text-base font-extrabold text-white">{event.title}</h3>
              <p className="text-xs text-slate-300 leading-relaxed">{event.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
