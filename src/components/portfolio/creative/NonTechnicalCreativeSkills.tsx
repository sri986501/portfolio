'use client';

import React from 'react';
import { Palette, Sparkles, Layout, Eye, Presentation, Layers } from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

const SKILL_ICONS: Record<string, React.ElementType> = {
  'Poster Designing': Palette,
  'Visual Design': Layers,
  'UI/UX Ideas': Layout,
  'Creative Branding': Sparkles,
  'Content Presentation': Presentation,
  'Canva-based Design': Eye,
};

export const NonTechnicalCreativeSkills: React.FC = () => {
  return (
    <section 
      id="nontech-skills" 
      aria-label="Creative Skills"
      className="py-14 sm:py-18 bg-[#0A0A0D] text-white relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-red-600/[0.03] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-12 sm:space-y-16 relative z-10">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
              {NON_TECHNICAL_DATA.creativeSkills.eyebrow}
            </span>
          </div>

          <h2 className="font-nontech-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
            {NON_TECHNICAL_DATA.creativeSkills.sectionTitle}
          </h2>

          <p className="font-nontech-body text-sm sm:text-base text-zinc-300 max-w-xl font-light">
            {NON_TECHNICAL_DATA.creativeSkills.description}
          </p>
        </div>

        {/* 6 Creative Skill Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {NON_TECHNICAL_DATA.creativeSkills.skills.map((skillName, idx) => {
            const Icon = SKILL_ICONS[skillName] || Sparkles;

            return (
              <div
                key={skillName}
                className="p-7 rounded-[2rem] bg-[#0E0B0E] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all duration-300 space-y-5 flex flex-col justify-between group shadow-xl"
              >
                <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                  <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-red-500/20 flex items-center justify-center text-red-400 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </div>
                  <span className="font-mono text-xs text-zinc-500">
                    0{idx + 1}
                  </span>
                </div>

                <div className="space-y-2">
                  <h3 className="font-nontech-heading text-xl font-bold uppercase tracking-tight text-white group-hover:text-red-400 transition-colors">
                    {skillName}
                  </h3>
                  <p className="font-nontech-body text-xs text-zinc-400 leading-relaxed font-light">
                    Visual communication and disciplined design execution ensuring message clarity and audience resonance.
                  </p>
                </div>

                <div className="pt-3 border-t border-white/[0.04] flex items-center gap-2 text-[10px] font-mono text-zinc-500 uppercase tracking-wider">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  <span>Creative Discipline</span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
