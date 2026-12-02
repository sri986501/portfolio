'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  FileImage, 
  Layers, 
  Layout, 
  Sparkles, 
  Presentation, 
  PenTool, 
  Code
} from 'lucide-react';
import { CREATIVE_DATA, CreativeSkill } from '@/lib/data/creativePortfolioData';

const SKILL_ICONS: Record<string, React.ElementType> = {
  FileImage,
  Layers,
  Layout,
  Sparkles,
  Presentation,
  PenTool,
  Code,
};

export const CreativeSkillsSection: React.FC = () => {
  return (
    <section id="nontech-skills" aria-label="Creative Skills" className="py-20 sm:py-28 lg:py-32 bg-[#0C080B] text-white relative overflow-hidden border-t border-b border-white/[0.06]">
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-red-600/[0.035] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-20 relative z-10">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="font-harry-p text-sm text-[#D4AF37] uppercase tracking-[0.25em] font-bold">
              {CREATIVE_DATA.skills.eyebrow}
            </span>
          </div>
          <h2 className="font-road-range text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white">
            {CREATIVE_DATA.skills.sectionTitle}
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 max-w-2xl font-light">
            {CREATIVE_DATA.skills.subtitle}
          </p>
        </div>

        {/* Visual Skill Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {CREATIVE_DATA.skills.items.map((skill: CreativeSkill, idx: number) => {
            const Icon = SKILL_ICONS[skill.iconName] || Sparkles;
            const isFeatured = idx === 0; // Poster Designing gets featured accent

            return (
              <motion.div
                key={skill.id}
                whileHover={{ y: -5 }}
                transition={{ duration: 0.2 }}
                className={`p-7 rounded-[2rem] border transition-all duration-300 flex flex-col justify-between space-y-6 group cursor-default ${
                  isFeatured
                    ? 'bg-gradient-to-br from-[#1C0D11] via-[#14090C] to-[#0A0709] border-red-500/40 shadow-[0_15px_40px_rgba(239,68,68,0.15)] xl:col-span-2'
                    : 'bg-[#0E0A0D]/90 border-white/[0.08] hover:border-red-500/30 hover:bg-[#130A0D]'
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-2xl bg-white/[0.05] border border-red-500/20 flex items-center justify-center text-red-400 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all">
                      <Icon className="w-6 h-6" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-white/[0.04] text-zinc-300 border border-white/[0.08]">
                      {skill.badge}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[11px] font-mono tracking-wider uppercase text-zinc-400 font-semibold block">
                      {skill.category}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white group-hover:text-red-400 transition-colors">
                      {skill.title}
                    </h3>
                  </div>

                  <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                    {skill.description}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] space-y-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 block">
                    DELIVERABLES:
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {skill.deliverables.map((del) => (
                      <span
                        key={del}
                        className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-white/[0.03] text-zinc-300 border border-white/[0.06]"
                      >
                        {del}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
