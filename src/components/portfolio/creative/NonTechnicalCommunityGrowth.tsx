'use client';

import React from 'react';
import { Globe, TrendingUp, Mic, CheckCircle2, ShieldCheck, Sparkles } from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

export const NonTechnicalCommunityGrowth: React.FC = () => {
  return (
    <section 
      id="nontech-community" 
      aria-label="Community, Strengths and Personal Growth"
      className="py-14 sm:py-18 bg-[#0A0A0D] text-white relative overflow-hidden"
    >
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-red-600/[0.035] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-24 relative z-10">
        
        {/* ============================================================== */}
        {/* COMMUNITY & ICPC AMBASSADOR INVOLVEMENT */}
        {/* ============================================================== */}
        <div className="p-8 sm:p-12 lg:p-16 rounded-[2.5rem] bg-gradient-to-br from-[#180C11] via-[#10080C] to-[#0A0608] border border-red-500/25 shadow-2xl space-y-6">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-red-400" />
            <span className="font-mono text-xs text-red-400 uppercase tracking-widest font-bold">
              {NON_TECHNICAL_DATA.community.eyebrow}
            </span>
          </div>

          <h3 className="font-nontech-heading text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white">
            {NON_TECHNICAL_DATA.community.sectionTitle}
          </h3>

          <p className="font-nontech-body text-base sm:text-lg text-zinc-200 font-light leading-relaxed max-w-4xl">
            {NON_TECHNICAL_DATA.community.statement}
          </p>

          <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs font-mono text-red-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Competitive Programming Awareness • Student Engagement • Accurate Representation</span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* STRENGTHS (6 CORE PILLARS) */}
        {/* ============================================================== */}
        <div className="space-y-6">
          <div className="space-y-2">
            <span className="font-mono text-xs text-red-400 uppercase tracking-widest font-bold">
              {NON_TECHNICAL_DATA.strengthsAndGrowth.eyebrow}
            </span>
            <h3 className="font-nontech-heading text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
              {NON_TECHNICAL_DATA.strengthsAndGrowth.strengthsTitle}
            </h3>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
            {NON_TECHNICAL_DATA.strengthsAndGrowth.strengths.map((str) => (
              <div
                key={str}
                className="p-5 rounded-2xl bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all text-center space-y-2 group shadow-md"
              >
                <div className="w-2 h-2 rounded-full bg-red-500 mx-auto group-hover:scale-125 transition-transform" />
                <span className="font-nontech-heading text-xs sm:text-sm font-bold uppercase text-white group-hover:text-red-400 transition-colors block">
                  {str}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* PERSONAL GROWTH: COMMUNICATION & PUBLIC SPEAKING */}
        {/* ============================================================== */}
        <div className="p-8 sm:p-12 rounded-[2.5rem] bg-[#0E0A0D] border border-white/[0.08] space-y-6 shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <TrendingUp className="w-4 h-4 text-red-400" />
                <span className="font-mono text-xs text-red-400 uppercase tracking-widest font-bold">
                  ACTIVE INITIATIVE
                </span>
              </div>
              <h3 className="font-nontech-heading text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                {NON_TECHNICAL_DATA.strengthsAndGrowth.growthTitle}
              </h3>
            </div>

            <div className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-red-600/10 border border-red-500/25 text-xs font-mono text-red-300">
              <Mic className="w-3.5 h-3.5 text-red-400" />
              <span>Public Speaking &amp; Confidence</span>
            </div>
          </div>

          <p className="font-nontech-body text-base sm:text-lg text-zinc-200 font-light leading-relaxed max-w-4xl">
            {NON_TECHNICAL_DATA.strengthsAndGrowth.growthStatement}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-4 gap-3.5 pt-4 border-t border-white/[0.06] font-mono text-xs text-zinc-400">
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              ● Presentations
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              ● Project Demos
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              ● Team Discussions
            </div>
            <div className="p-3.5 rounded-xl bg-white/[0.02] border border-white/[0.04]">
              ● Event Activities
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};
