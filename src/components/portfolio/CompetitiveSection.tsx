'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { 
  Trophy, 
  Flame, 
  Code2, 
  Target, 
  Calendar, 
  Award, 
  ExternalLink,
  ChevronRight
} from 'lucide-react';

export const CompetitiveSection: React.FC = () => {
  const { codingStats } = useDeveloperStore();

  return (
    <section id="coding" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#0B0C0F] text-white relative overflow-hidden border-b border-white/[0.05]">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="space-y-2 mb-12">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
            <span>Algorithmic Rigor</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
            I solve problems before I solve products.
          </h2>
          <p className="text-sm text-zinc-400 max-w-xl">
            Competitive programming reinforces deep understanding of time complexity, memory allocation, dynamic programming, graph traversal, and edge case resilience.
          </p>
        </div>

        {/* Main Grid: Stats & Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Key Metric Highlights (7 columns) */}
          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
            
            {/* Card 1: Problems Solved */}
            <div className="p-5 rounded-2xl bg-[#0f0f16]/90 border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between text-zinc-400 text-xs font-mono">
                <span>Total Solved</span>
                <Flame className="w-4 h-4 text-rose-400" />
              </div>
              <div className="text-3xl font-black font-mono text-white">
                {codingStats.problemsSolved.total}+
              </div>
              <p className="text-xs text-zinc-400">
                500+ on LeetCode; remaining across CodeChef, Codeforces, and GeeksforGeeks.
              </p>
            </div>

            {/* Card 2: Rating */}
            <div className="p-5 rounded-2xl bg-[#0f0f16]/90 border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between text-zinc-400 text-xs font-mono">
                <span>Competitive Rating</span>
                <Trophy className="w-4 h-4 text-amber-400" />
              </div>
              <div className="text-3xl font-black font-mono text-amber-300">
                {codingStats.rating}+
              </div>
              <p className="text-xs text-zinc-400">
                3★ Coder on CodeChef & consistent 1400+ rating on LeetCode.
              </p>
            </div>

            {/* Card 3: Global Contests */}
            <div className="p-5 rounded-2xl bg-[#0f0f16]/90 border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between text-zinc-400 text-xs font-mono">
                <span>Contest Participation</span>
                <Calendar className="w-4 h-4 text-sky-400" />
              </div>
              <div className="text-3xl font-black font-mono text-white">
                80+ Global Contests
              </div>
              <p className="text-xs text-zinc-400">
                Weekly & bi-weekly rated global competitive rounds on LeetCode & CodeChef.
              </p>
            </div>

            {/* Card 4: College Honor */}
            <div className="p-5 rounded-2xl bg-[#0f0f16]/90 border border-white/[0.08] space-y-2">
              <div className="flex items-center justify-between text-zinc-400 text-xs font-mono">
                <span>Competitive Standing</span>
                <Award className="w-4 h-4 text-emerald-400" />
              </div>
              <div className="text-2xl font-black font-mono text-emerald-400">
                Top 15 Rank
              </div>
              <p className="text-xs text-zinc-400">
                Among 400+ students in a college-level competitive programming competition.
              </p>
            </div>

            {/* Platform Links Row */}
            <div className="sm:col-span-2 p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2 text-xs font-mono text-zinc-400">
                <Code2 className="w-4 h-4 text-violet-400" />
                <span>Coding Platforms:</span>
              </div>
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-xs">
                <a
                  href="https://leetcode.com/711524bad163"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-amber-300 font-semibold border border-white/[0.08] flex items-center gap-1.5 transition-colors"
                >
                  <span>LeetCode</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href="https://codechef.com/users/sriveridevi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-amber-400 font-semibold border border-white/[0.08] flex items-center gap-1.5 transition-colors"
                >
                  <span>CodeChef (3★)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href="https://codeforces.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-sky-400 font-semibold border border-white/[0.08] flex items-center gap-1.5 transition-colors"
                >
                  <span>Codeforces</span>
                  <ExternalLink className="w-3 h-3" />
                </a>

                <a
                  href="https://atcoder.jp"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] text-zinc-300 font-semibold border border-white/[0.08] flex items-center gap-1.5 transition-colors"
                >
                  <span>AtCoder</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
            </div>

          </div>

          {/* Difficulty Distribution Breakdown (5 columns) */}
          <div className="lg:col-span-5 p-6 rounded-3xl bg-[#101018]/90 border border-white/[0.08] space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
              <h3 className="font-bold text-white text-base">
                Problem Difficulty Breakdown
              </h3>
              <span className="text-xs font-mono text-zinc-400">
                1000 Total
              </span>
            </div>

            {/* Visual Difficulty Bars */}
            <div className="space-y-4 font-mono text-xs">
              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-emerald-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" />
                    Easy Problems
                  </span>
                  <span className="text-zinc-300 font-bold">{codingStats.problemsSolved.easy} (45%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/[0.05] overflow-hidden">
                  <div className="h-full bg-emerald-400 rounded-full" style={{ width: '45%' }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-indigo-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-indigo-400" />
                    Medium Problems
                  </span>
                  <span className="text-zinc-300 font-bold">{codingStats.problemsSolved.medium} (42%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/[0.05] overflow-hidden">
                  <div className="h-full bg-indigo-400 rounded-full" style={{ width: '42%' }} />
                </div>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between">
                  <span className="text-rose-400 font-semibold flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-400" />
                    Hard Problems
                  </span>
                  <span className="text-zinc-300 font-bold">{codingStats.problemsSolved.hard} (13%)</span>
                </div>
                <div className="w-full h-2 rounded-full bg-white/[0.05] overflow-hidden">
                  <div className="h-full bg-rose-400 rounded-full" style={{ width: '13%' }} />
                </div>
              </div>
            </div>

            <div className="pt-2 text-[11px] text-zinc-400 leading-relaxed font-sans border-t border-white/[0.06]">
              Focus on multi-pointer techniques, recursion trees, binary search on answer spaces, and graph shortest-path optimizations.
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
