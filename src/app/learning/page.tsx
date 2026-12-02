'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { BookOpen, CheckCircle2, ExternalLink, Flame } from 'lucide-react';

export default function LearningPage() {
  const { learningItems, updateLearningProgress } = useDeveloperStore();

  return (
    <div className="space-y-6 font-sans">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <BookOpen className="w-6 h-6 text-emerald-400" />
            <h1 className="text-2xl font-black text-white">Learning Management Dashboard (LMS)</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Track active courses, technical books, certifications, videos, and research papers with completion roadmaps.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {learningItems.map((item) => (
          <div key={item.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 bg-slate-900/60">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold">
                  {item.type} • {item.provider}
                </span>
                <h3 className="text-base font-bold text-white mt-1">{item.title}</h3>
              </div>
              <span className="text-xs font-mono font-bold text-emerald-400">{item.progress}%</span>
            </div>

            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${item.progress}%` }}></div>
            </div>

            <div className="flex items-center justify-between text-xs text-slate-400 font-mono pt-1">
              <span>Modules: {item.completedModules} / {item.totalModules} Completed</span>
              <span>Estimated: {item.estimatedCompletion}</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
