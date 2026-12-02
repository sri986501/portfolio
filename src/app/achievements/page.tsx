'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Trophy, Award, Code2, GitBranch, Flame, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function AchievementsPage() {
  const { achievements } = useDeveloperStore();

  const handleConfetti = () => {
    confetti({
      particleCount: 100,
      spread: 70,
      origin: { y: 0.6 }
    });
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Trophy className="w-6 h-6 text-amber-400" />
            <h1 className="text-2xl font-black text-white">Achievement Trophy Room</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Gamified milestone achievements unlocked across competitive problem solving, open source, and hackathons.
          </p>
        </div>

        <button
          onClick={handleConfetti}
          className="px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-glow-accent transition-all flex items-center gap-1.5"
        >
          <span>🎉 Celebrate Milestones</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {achievements.map((ach) => (
          <div key={ach.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 bg-slate-900/60 flex flex-col justify-between">
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/20 font-bold">
                  {ach.tier} Tier
                </span>
                {ach.unlocked && <CheckCircle2 className="w-4 h-4 text-emerald-400" />}
              </div>

              <h3 className="text-base font-extrabold text-white">{ach.title}</h3>
              <p className="text-xs text-slate-300">{ach.description}</p>
            </div>

            <div className="pt-2 border-t border-slate-800 text-[11px] font-mono text-slate-400 flex items-center justify-between">
              <span>Unlocked: {ach.unlockedDate}</span>
              <span className="text-emerald-400 font-bold">100% Complete</span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
