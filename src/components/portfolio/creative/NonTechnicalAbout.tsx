'use client';

import React from 'react';
import { Sparkles, CheckCircle2 } from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

export const NonTechnicalAbout: React.FC = () => {
  return (
    <section 
      id="nontech-about" 
      aria-label="About Me & Personality"
      className="py-14 sm:py-18 bg-[#0A0A0D] text-white relative overflow-hidden"
    >
      {/* Background Soft Red Glow */}
      <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] bg-red-600/[0.035] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-24 relative z-10">
        
        {/* Eyebrow & Main Intro Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Heading & Core Quote */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {NON_TECHNICAL_DATA.about.eyebrow}
              </span>
            </div>

            <h2 className="font-nontech-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[0.95] text-white">
              CURIOSITY<br />
              MEETS<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 to-rose-400">
                PURPOSE.
              </span>
            </h2>

            <p className="font-mono text-xs text-zinc-400 tracking-wider uppercase leading-relaxed">
              {NON_TECHNICAL_DATA.about.quote}
            </p>

            {/* Subtle Creative Card */}
            <div className="p-6 rounded-3xl bg-white/[0.02] border border-red-500/20 space-y-3">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-300">
                <Sparkles className="w-4 h-4 text-red-400" />
                <span>THE HUMAN PERSPECTIVE</span>
              </div>
              <p className="font-nontech-body text-xs text-zinc-300 leading-relaxed font-light">
                Engineering provides functionality, while visual design and active collaboration bring human clarity and purpose.
              </p>
            </div>
          </div>

          {/* Right Column: Confirmed Statement & 6 Personality Traits */}
          <div className="lg:col-span-7 space-y-8">
            <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#160B0F] via-[#10090C] to-[#0A0A0D] border border-red-500/20 shadow-2xl space-y-8">
              <div className="space-y-4">
                <span className="text-[11px] font-mono text-red-400 uppercase tracking-widest font-bold block">
                  ABOUT ME
                </span>
                <p className="font-nontech-body text-base sm:text-lg text-zinc-200 font-light leading-relaxed">
                  {NON_TECHNICAL_DATA.about.statement}
                </p>
              </div>

              {/* Personality: 6 Confirmed Traits */}
              <div className="pt-6 border-t border-white/[0.08] space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono text-zinc-400 tracking-wider uppercase block font-bold">
                    PERSONALITY TRAITS:
                  </span>
                  <span className="text-[10px] font-mono text-red-400 uppercase">
                    6 Core Mindsets
                  </span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  {NON_TECHNICAL_DATA.about.personality.map((trait) => (
                    <div 
                      key={trait.name}
                      className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] hover:border-red-500/40 hover:bg-red-500/[0.03] transition-all space-y-1 group"
                    >
                      <div className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500 group-hover:scale-125 transition-transform" />
                        <span className="font-nontech-heading text-xs font-bold uppercase text-white tracking-wide">
                          {trait.name}
                        </span>
                      </div>
                      <p className="font-nontech-body text-[11px] text-zinc-400 font-light leading-relaxed pl-3.5">
                        {trait.desc}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
