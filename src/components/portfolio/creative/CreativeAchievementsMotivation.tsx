'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Flame, 
  Globe, 
  CheckCircle2
} from 'lucide-react';
import { CREATIVE_DATA } from '@/lib/data/creativePortfolioData';

export const CreativeAchievementsMotivation: React.FC = () => {
  return (
    <section id="nontech-community" aria-label="Community, Achievements and Strengths" className="py-20 sm:py-28 lg:py-32 bg-[#0A0A0D] text-white relative overflow-hidden border-t border-white/[0.06]">
      {/* Background Radial Backlight */}
      <div className="absolute top-1/3 right-1/4 w-[700px] h-[500px] bg-red-600/[0.03] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-24 sm:space-y-32 relative z-10">
        
        {/* ============================================================== */}
        {/* COMMUNITY / ICPC AMBASSADOR INVOLVEMENT */}
        {/* ============================================================== */}
        <div className="p-8 sm:p-14 lg:p-16 rounded-[2.5rem] bg-gradient-to-br from-[#180C11] via-[#10080C] to-[#0A0608] border border-red-500/25 shadow-2xl relative overflow-hidden space-y-6">
          <div className="flex items-center gap-2">
            <Globe className="w-4 h-4 text-red-400" />
            <span className="font-mono text-xs text-red-400 uppercase tracking-widest font-bold">
              {CREATIVE_DATA.community.eyebrow}
            </span>
          </div>

          <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-none">
            {CREATIVE_DATA.community.sectionTitle}
          </h3>

          <p className="text-base sm:text-lg text-zinc-200 font-light leading-relaxed max-w-4xl">
            {CREATIVE_DATA.community.text}
          </p>

          <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs font-mono text-red-400">
            <CheckCircle2 className="w-4 h-4" />
            <span>Competitive Programming Awareness • Student Engagement • Accurate Representation</span>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 21 — ACHIEVEMENTS: VISUAL ACHIEVEMENT WALL (NON-TECHNICAL) */}
        {/* ============================================================== */}
        <div className="space-y-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.achievements.eyebrow}
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
              {CREATIVE_DATA.achievements.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 max-w-xl font-light">
              {CREATIVE_DATA.achievements.subtitle}
            </p>
          </div>

          {/* Achievement Grid with Bold Statistics */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
            {CREATIVE_DATA.achievements.stats.map((stat, idx) => (
              <motion.div
                key={stat.label}
                whileHover={{ y: -5, scale: 1.02 }}
                transition={{ duration: 0.2 }}
                className="p-6 sm:p-8 rounded-[2rem] bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 transition-all space-y-4 shadow-lg cursor-default"
              >
                <div className="space-y-1">
                  <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                    BENCHMARK {'//'} 0{idx + 1}
                  </span>
                  <div className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white">
                    {stat.value}
                  </div>
                </div>

                <div className="space-y-1">
                  <h3 className="text-xs sm:text-sm font-bold text-zinc-200 uppercase leading-snug">
                    {stat.label}
                  </h3>
                  <p className="text-[11px] font-mono text-red-400 font-medium">
                    {stat.highlight}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 22 — MOTIVATION: WHAT KEEPS ME BUILDING? */}
        {/* ============================================================== */}
        <div className="p-8 sm:p-14 lg:p-18 rounded-[2.5rem] bg-gradient-to-br from-[#1A0B0F] via-[#10080B] to-[#0A0709] border border-red-500/20 shadow-2xl relative overflow-hidden space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Flame className="w-4 h-4 text-red-400" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-widest font-bold">
                {CREATIVE_DATA.motivation.eyebrow}
              </span>
            </div>
            <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
              {CREATIVE_DATA.motivation.sectionTitle}
            </h3>
          </div>

          <p className="text-base sm:text-xl lg:text-2xl text-zinc-200 font-light leading-relaxed max-w-4xl">
            &ldquo;{CREATIVE_DATA.motivation.text}&rdquo;
          </p>

          {/* Large Kinetic Typography Words: LEARN BUILD CREATE SOLVE IMPROVE */}
          <div className="pt-6 border-t border-white/[0.08] flex flex-wrap items-center gap-3 sm:gap-6 font-mono text-sm sm:text-xl font-black tracking-widest uppercase">
            {CREATIVE_DATA.motivation.keywords.map((word, wIdx) => (
              <span 
                key={word}
                className="hover:scale-110 transition-transform cursor-default"
                style={{
                  color: wIdx % 2 === 0 ? '#FFFFFF' : '#EF4444',
                }}
              >
                {word} {wIdx < CREATIVE_DATA.motivation.keywords.length - 1 && '•'}
              </span>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 23 — STRENGTHS: INTERACTIVE STRENGTH CARDS */}
        {/* ============================================================== */}
        <div className="space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.strengths.eyebrow}
              </span>
            </div>
            <h3 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
              {CREATIVE_DATA.strengths.sectionTitle}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CREATIVE_DATA.strengths.list.map((str) => (
              <div
                key={str.name}
                className="p-6 rounded-3xl bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all space-y-3 group cursor-default"
              >
                <div className="flex items-center justify-between">
                  <h4 className="text-lg font-black uppercase text-white group-hover:text-red-400 transition-colors">
                    {str.name}
                  </h4>
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  {str.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
