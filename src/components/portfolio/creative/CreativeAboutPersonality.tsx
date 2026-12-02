'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Compass, 
  Palette, 
  Zap, 
  ShieldCheck, 
  Target, 
  Sparkles, 
  ArrowRight
} from 'lucide-react';
import { CREATIVE_DATA, PersonalityTrait } from '@/lib/data/creativePortfolioData';

const ICONS_MAP: Record<string, React.ElementType> = {
  Compass,
  Palette,
  Zap,
  ShieldCheck,
  Target,
  Sparkles,
};

export const CreativeAboutPersonality: React.FC = () => {
  const [activeTrait, setActiveTrait] = useState<string | null>(null);

  return (
    <section id="nontech-about" aria-label="About Me & Personality" className="py-20 sm:py-28 lg:py-32 bg-[#0A0A0D] text-white relative overflow-hidden">
      {/* Background Soft Red Radial Glow */}
      <div className="absolute top-1/3 left-1/4 w-[500px] h-[500px] bg-red-600/[0.035] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 right-1/4 w-[500px] h-[500px] bg-rose-700/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-24 sm:space-y-32 relative z-10">
        
        {/* ============================================================== */}
        {/* 08 — ABOUT ME: VISUAL INTRO & PERSONALITY TAGS */}
        {/* ============================================================== */}
        <div className="space-y-12">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="font-harry-p text-sm text-[#D4AF37] uppercase tracking-[0.25em] font-bold">
              {CREATIVE_DATA.about.eyebrow}
            </span>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* LEFT: Large typography & philosophy block */}
            <div className="lg:col-span-5 space-y-6">
              <h2 className="font-road-range text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[0.95] text-white">
                CURIOSITY<br />
                MEETS<br />
                <span className="brush-distressed-crimson">
                  PURPOSE.
                </span>
              </h2>

              <p className="font-mono text-xs text-zinc-400 tracking-wider uppercase leading-relaxed">
                {CREATIVE_DATA.about.leadQuote}
              </p>

              {/* Artistic geometric accent card */}
              <div className="p-6 rounded-3xl bg-white/[0.02] border border-red-500/20 relative overflow-hidden space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono font-bold text-red-300">
                  <Sparkles className="w-4 h-4 text-red-400" />
                  <span>THE HUMAN PERSPECTIVE</span>
                </div>
                <p className="text-xs text-zinc-300 leading-relaxed font-light">
                  Code produces function; design provides clarity and meaning. Combining curiosity with visual design and proactive teamwork turns ideas into solutions people genuinely enjoy using.
                </p>
              </div>
            </div>

            {/* RIGHT: Short personal introduction & personality tags */}
            <div className="lg:col-span-7 space-y-8">
              <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#160B0F] via-[#10090C] to-[#0A0A0D] border border-red-500/20 shadow-2xl relative space-y-8">
                <div className="space-y-4">
                  <span className="text-[11px] font-mono text-red-400 uppercase tracking-widest font-bold block">
                    PHILOSOPHY &amp; BACKGROUND
                  </span>
                  <p className="text-base sm:text-lg lg:text-xl text-zinc-200 font-light leading-relaxed">
                    {CREATIVE_DATA.about.bodyText}
                  </p>
                </div>

                {/* Animated Personality Pills */}
                <div className="pt-4 border-t border-white/[0.08] space-y-3">
                  <span className="text-xs font-mono text-zinc-400 tracking-wider uppercase block">
                    Core Personality Attributes:
                  </span>
                  <div className="flex flex-wrap gap-2.5">
                    {CREATIVE_DATA.about.tags.map((tag) => (
                      <motion.span
                        key={tag}
                        whileHover={{ scale: 1.05, y: -2 }}
                        className="px-4 py-1.5 rounded-full text-xs font-mono font-bold tracking-wider uppercase bg-white/[0.04] border border-red-500/20 text-white hover:border-red-500 hover:text-red-300 transition-colors cursor-default flex items-center gap-1.5"
                      >
                        <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                        <span>{tag}</span>
                      </motion.span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* 09 — PERSONALITY SECTION: HOW I WORK (INTERACTIVE CARDS) */}
        {/* ============================================================== */}
        <div className="space-y-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-harry-p text-sm text-[#D4AF37] uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.personality.eyebrow}
              </span>
            </div>
            <h3 className="font-road-range text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              {CREATIVE_DATA.personality.sectionTitle}
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 max-w-xl font-light">
              Six core personal drivers that guide how I approach projects, team dynamics, problems, and visual design.
            </p>
          </div>

          {/* Interactive Trait Cards Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CREATIVE_DATA.personality.traits.map((trait: PersonalityTrait) => {
              const IconComponent = ICONS_MAP[trait.iconName] || Sparkles;
              const isHovered = activeTrait === trait.id;

              return (
                <motion.div
                  key={trait.id}
                  onMouseEnter={() => setActiveTrait(trait.id)}
                  onMouseLeave={() => setActiveTrait(null)}
                  whileHover={{ y: -6, scale: 1.015 }}
                  transition={{ duration: 0.25 }}
                  className="group relative p-8 rounded-[2rem] bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all duration-300 flex flex-col justify-between min-h-[290px] shadow-lg cursor-default overflow-hidden"
                  style={{
                    borderColor: isHovered ? '#EF4444' : undefined,
                    boxShadow: isHovered ? '0 15px 35px -5px rgba(220, 38, 38, 0.35)' : undefined,
                  }}
                >
                  {/* Subtle Top Glowing Orb */}
                  <div 
                    className="absolute -top-12 -right-12 w-32 h-32 rounded-full blur-2xl pointer-events-none transition-opacity duration-300 bg-red-600"
                    style={{
                      opacity: isHovered ? 0.25 : 0.08,
                    }}
                  />

                  <div className="space-y-5 relative z-10">
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:rotate-6 bg-red-500/10 text-red-400 border border-red-500/25">
                        <IconComponent className="w-6 h-6" />
                      </div>
                      <span className="font-mono text-xs text-zinc-500 font-bold tracking-widest uppercase">
                        TRAIT {'//'} {trait.id.slice(0, 3)}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h4 className="text-xl sm:text-2xl font-black uppercase tracking-tight text-white group-hover:text-red-400 transition-colors">
                        {trait.name}
                      </h4>
                      <p className="text-xs font-mono tracking-wider font-semibold uppercase text-red-300">
                        {trait.subtitle}
                      </p>
                    </div>

                    <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                      {trait.description}
                    </p>
                  </div>

                  <div className="pt-4 mt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                    <span>ACTION PRINCIPLE</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-1 text-red-400" />
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
