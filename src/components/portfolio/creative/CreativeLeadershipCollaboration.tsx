'use client';

import React from 'react';
import { 
  ShieldCheck, 
  Users, 
  MessageSquare, 
  Globe
} from 'lucide-react';
import { CREATIVE_DATA } from '@/lib/data/creativePortfolioData';

export const CreativeLeadershipCollaboration: React.FC = () => {
  return (
    <section id="nontech-personality" aria-label="Collaboration and Communication" className="py-20 sm:py-28 lg:py-32 bg-[#0C080B] text-white relative overflow-hidden border-t border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-24 sm:space-y-32 relative z-10">
        
        {/* ============================================================== */}
        {/* 17 & 18 — LEADERSHIP & TEAMWORK WORKFLOW */}
        {/* ============================================================== */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16">
          
          {/* LEADERSHIP: TAKING RESPONSIBILITY */}
          <div className="p-8 sm:p-12 rounded-[2.5rem] bg-[#0E0A0D] border border-white/[0.08] space-y-8 flex flex-col justify-between hover:border-red-500/30 transition-all">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                  {CREATIVE_DATA.leadership.eyebrow}
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                {CREATIVE_DATA.leadership.sectionTitle}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                {CREATIVE_DATA.leadership.text}
              </p>
            </div>

            <div className="space-y-3 pt-4 border-t border-white/[0.06]">
              {CREATIVE_DATA.leadership.pillars.map((pillar) => (
                <div key={pillar.title} className="p-4 rounded-2xl bg-white/[0.02] border border-red-500/15 space-y-1">
                  <span className="font-mono text-xs font-bold text-white uppercase block">
                    {pillar.title}
                  </span>
                  <p className="text-xs text-zinc-400 font-light">
                    {pillar.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* TEAMWORK: HOW I WORK WITH PEOPLE */}
          <div className="p-8 sm:p-12 rounded-[2.5rem] bg-[#0E0A0D] border border-white/[0.08] space-y-8 flex flex-col justify-between hover:border-red-500/30 transition-all">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <span className="w-2 h-2 rounded-full bg-red-500" />
                <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                  {CREATIVE_DATA.teamwork.eyebrow}
                </span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
                {CREATIVE_DATA.teamwork.sectionTitle}
              </h3>
              <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                {CREATIVE_DATA.teamwork.text}
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 pt-4 border-t border-white/[0.06]">
              {CREATIVE_DATA.teamwork.workflow.map((step) => (
                <div key={step.step} className="p-4 rounded-2xl bg-white/[0.02] border border-red-500/15 space-y-1">
                  <span className="font-mono text-xs text-red-400 font-black">{step.step} {'//'}</span>
                  <div className="text-xs font-bold text-white uppercase">{step.title}</div>
                  <p className="text-[11px] text-zinc-400 font-light leading-relaxed">{step.desc}</p>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* ============================================================== */}
        {/* 19 — COMMUNICATION */}
        {/* ============================================================== */}
        <div className="space-y-10">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.communication.eyebrow}
              </span>
            </div>
            <h3 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
              {CREATIVE_DATA.communication.sectionTitle}
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 max-w-2xl font-light">
              {CREATIVE_DATA.communication.text}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {CREATIVE_DATA.communication.channels.map((ch) => (
              <div 
                key={ch.title}
                className="p-6 rounded-3xl bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/30 transition-all space-y-2 group"
              >
                <div className="flex items-center gap-2 text-sm font-bold text-white uppercase group-hover:text-red-400 transition-colors">
                  <MessageSquare className="w-4 h-4 text-red-400" />
                  <span>{ch.title}</span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {ch.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
