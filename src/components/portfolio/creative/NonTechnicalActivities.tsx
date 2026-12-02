'use client';

import React from 'react';
import { Trophy, Calendar, CheckCircle2, Flag } from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

export const NonTechnicalActivities: React.FC = () => {
  return (
    <section 
      id="nontech-activities" 
      aria-label="Hackathons and Events"
      className="py-14 sm:py-18 bg-[#0A0A0D] text-white relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-red-600/[0.035] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16 relative z-10">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
              {NON_TECHNICAL_DATA.activities.eyebrow}
            </span>
          </div>
          <h2 className="font-nontech-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
            {NON_TECHNICAL_DATA.activities.sectionTitle}
          </h2>
          <p className="font-nontech-body text-sm sm:text-base text-zinc-300 max-w-xl font-light">
            {NON_TECHNICAL_DATA.activities.description}
          </p>
        </div>

        {/* 7 Confirmed Events Cards (No invented dates, prizes or awards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
          {NON_TECHNICAL_DATA.activities.events.map((eventName, idx) => (
            <div
              key={eventName}
              className="p-6 rounded-[2rem] bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all duration-300 flex flex-col justify-between space-y-4 group shadow-lg"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.06]">
                <div className="w-9 h-9 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 group-hover:bg-red-500 group-hover:text-white transition-all">
                  <Flag className="w-4 h-4" />
                </div>
                <span className="font-mono text-xs text-zinc-500">
                  0{idx + 1}
                </span>
              </div>

              <div className="space-y-1">
                <h3 className="font-nontech-heading text-lg font-bold uppercase tracking-tight text-white group-hover:text-red-400 transition-colors">
                  {eventName}
                </h3>
                <span className="text-[11px] font-mono text-zinc-400 uppercase block">
                  Participation &amp; Team Sprint
                </span>
              </div>

              <div className="pt-3 border-t border-white/[0.04] flex items-center gap-2 text-[10px] font-mono text-zinc-500">
                <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                <span>CONFIRMED PARTICIPATION</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
