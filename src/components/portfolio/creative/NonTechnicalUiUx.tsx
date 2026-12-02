'use client';

import React from 'react';
import { Eye, Layers, Layout, Sparkles } from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

export const NonTechnicalUiUx: React.FC = () => {
  return (
    <section 
      id="nontech-uiux" 
      aria-label="UI/UX and Visual Thinking"
      className="py-14 sm:py-18 bg-[#0C080B] text-white relative overflow-hidden border-t border-b border-white/[0.06]"
    >
      <div className="absolute top-1/2 left-1/3 w-[600px] h-[500px] bg-red-600/[0.03] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 relative z-10">
        
        {/* Header */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {NON_TECHNICAL_DATA.uiux.eyebrow}
              </span>
            </div>
            <h2 className="font-nontech-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
              {NON_TECHNICAL_DATA.uiux.sectionTitle}
            </h2>
          </div>

          {/* Confirmed Quote */}
          <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-r from-[#170B10] via-[#10080B] to-[#0A0608] border border-red-500/20 shadow-2xl">
            <p className="font-nontech-body text-base sm:text-xl text-zinc-200 font-light leading-relaxed max-w-4xl">
              {NON_TECHNICAL_DATA.uiux.quote}
            </p>
          </div>
        </div>

        {/* 3 Core UI/UX Principles */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
          {NON_TECHNICAL_DATA.uiux.principles.map((p, idx) => (
            <div
              key={p.title}
              className="p-8 rounded-[2rem] bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#140A0E] transition-all duration-300 space-y-5 group shadow-xl"
            >
              <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                <div className="w-10 h-10 rounded-2xl bg-white/[0.04] border border-red-500/20 flex items-center justify-center text-red-400 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all">
                  <Layout className="w-5 h-5" />
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  0{idx + 1}
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="font-nontech-heading text-2xl font-bold uppercase tracking-tight text-white group-hover:text-red-400 transition-colors">
                  {p.title}
                </h3>
                <p className="font-nontech-body text-xs sm:text-sm text-zinc-300 leading-relaxed font-light">
                  {p.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
