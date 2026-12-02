'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Check, 
  Layers, 
  Grid3X3, 
  Type, 
  Palette, 
  Compass, 
  Eye, 
  Sparkles,
  Maximize2
} from 'lucide-react';
import { CREATIVE_DATA, DesignPrinciple } from '@/lib/data/creativePortfolioData';

export const CreativeUiUxSection: React.FC = () => {
  const [activeConcept, setActiveConcept] = useState<string>('layout');

  const renderInteractiveDemo = (type: string) => {
    switch (type) {
      case 'layout':
        return (
          <div className="w-full h-36 rounded-xl bg-white/[0.03] border border-red-500/20 p-3 flex flex-col justify-between">
            <div className="flex gap-2">
              <div className="w-1/3 h-3 rounded bg-red-500/50 animate-pulse" />
              <div className="w-2/3 h-3 rounded bg-white/10" />
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="h-16 rounded bg-white/5 border border-white/5 flex items-center justify-center text-[10px] font-mono text-zinc-500">GRID 01</div>
              <div className="h-16 rounded bg-red-500/15 border border-red-500/40 flex items-center justify-center text-[10px] font-mono text-red-400 font-bold">FOCAL POINT</div>
              <div className="h-16 rounded bg-white/5 border border-white/5 flex items-center justify-center text-[10px] font-mono text-zinc-500">GRID 03</div>
            </div>
          </div>
        );
      case 'ux':
        return (
          <div className="w-full h-36 rounded-xl bg-white/[0.03] border border-red-500/20 p-4 flex items-center justify-between">
            <div className="space-y-1.5">
              <div className="text-xs font-mono text-rose-400 font-bold flex items-center gap-1.5">
                <Check className="w-3.5 h-3.5" />
                <span>Zero Latency Feedback</span>
              </div>
              <p className="text-[11px] text-zinc-400 font-light">Immediate visual confirmation on every user interaction</p>
            </div>
            <motion.div 
              animate={{ scale: [1, 1.06, 1] }} 
              transition={{ repeat: Infinity, duration: 2 }}
              className="px-3.5 py-2 rounded-lg bg-red-500/20 text-red-300 font-mono text-xs border border-red-500/30 font-bold"
            >
              &lt;100ms Action
            </motion.div>
          </div>
        );
      case 'hierarchy':
        return (
          <div className="w-full h-36 rounded-xl bg-white/[0.03] border border-red-500/20 p-4 flex flex-col justify-center space-y-2">
            <div className="text-sm sm:text-base font-black text-white uppercase tracking-tight">PRIMARY HEADLINE (900 WEIGHT)</div>
            <div className="text-xs font-medium text-zinc-300">Secondary supporting subtext with balanced line height</div>
            <div className="text-[10px] font-mono text-red-400 uppercase tracking-widest">Tertiary metadata &amp; tags</div>
          </div>
        );
      case 'interaction':
        return (
          <div className="w-full h-36 rounded-xl bg-white/[0.03] border border-red-500/20 p-4 flex items-center justify-center gap-4">
            <motion.button
              whileHover={{ scale: 1.06 }}
              whileTap={{ scale: 0.95 }}
              className="px-5 py-2.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white font-mono text-xs font-bold shadow-lg shadow-red-600/30 cursor-pointer"
            >
              Tactile Micro-Hover
            </motion.button>
          </div>
        );
      case 'accessibility':
        return (
          <div className="w-full h-36 rounded-xl bg-white/[0.03] border border-red-500/20 p-4 flex flex-col justify-center space-y-2">
            <div className="flex items-center justify-between text-xs font-mono">
              <span className="text-zinc-400">Contrast Ratio</span>
              <span className="text-red-400 font-bold">14.8 : 1 (AAA Highest)</span>
            </div>
            <div className="w-full h-2 rounded-full bg-white/10 overflow-hidden">
              <div className="w-full h-full bg-red-500" />
            </div>
            <div className="text-[10px] font-mono text-zinc-400">WCAG 2.1 AAA Compliant contrast &amp; clear focus rings</div>
          </div>
        );
      case 'simplicity':
        return (
          <div className="w-full h-36 rounded-xl bg-white/[0.03] border border-red-500/20 p-4 flex items-center justify-center text-center">
            <div className="space-y-1">
              <span className="font-mono text-xs font-black text-red-400 tracking-widest uppercase">SUBTRACT UNTIL PERFECT</span>
              <p className="text-[11px] text-zinc-400 max-w-xs font-light">Eliminating decorative noise so core purpose shines directly.</p>
            </div>
          </div>
        );
      default:
        return null;
    }
  };

  return (
    <section 
      id="nontech-uiux" 
      aria-label="UI/UX and Visual Thinking" 
      className="py-20 sm:py-28 lg:py-32 bg-[#0C080B] text-white relative overflow-hidden border-t border-b border-white/[0.06]"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/3 left-1/4 w-[600px] h-[600px] bg-red-600/[0.035] rounded-full blur-[190px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-24 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-6">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-harry-p text-sm text-[#D4AF37] uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.uiux.eyebrow}
              </span>
            </div>
            <h2 className="font-road-range text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[0.95]">
              {CREATIVE_DATA.uiux.sectionTitle}
            </h2>
          </div>

          {/* Editorial Quote Banner */}
          <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-r from-[#170B10] via-[#10080B] to-[#0A0608] border border-red-500/20 shadow-2xl">
            <p className="text-base sm:text-xl lg:text-2xl text-zinc-200 font-light italic leading-relaxed max-w-4xl">
              &ldquo;{CREATIVE_DATA.uiux.quote}&rdquo;
            </p>
          </div>
        </div>

        {/* 1. VISUAL COMPOSITION & EDITORIAL LAYOUT SHOWCASE (FEATURE PIECE) */}
        <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#150A0E] via-[#0E0609] to-[#090406] border border-red-500/25 shadow-2xl space-y-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 pb-6 border-b border-white/[0.08]">
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono text-red-400 font-bold uppercase tracking-widest">
                <Grid3X3 className="w-4 h-4" />
                <span>EDITORIAL STUDY // THE GEOMETRY OF STRUCTURE</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                Layout, Typography &amp; Composition Hierarchy
              </h3>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono text-zinc-400">
              <span className="px-3 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                Swiss Grid System
              </span>
              <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-300 border border-red-500/25">
                Golden Ratio Rhythm
              </span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Visual Design Artwork */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-black">
                <Image
                  src="/images/non-tech/design-composition.jpg"
                  alt="Minimalist graphic design composition study illustrating Swiss grid layout and typography hierarchy"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-zinc-300 bg-black/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                  <span>SWISS EDITORIAL SPREAD</span>
                  <span className="text-[#D4AF37]">COMPOSITION STUDY</span>
                </div>
              </div>
            </div>

            {/* Design Disciplines Breakdown */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-red-400 font-bold uppercase">
                  <Type className="w-3.5 h-3.5" />
                  <span>Disciplined Typography Scale</span>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Clear font weights and optical margins that guide the reader effortlessly from high-impact headings down into body prose.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-rose-400 font-bold uppercase">
                  <Palette className="w-3.5 h-3.5" />
                  <span>Curated Harmonic Palette</span>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Obsidian, dark crimson, vivid red accents, and muted gold details create a rich, cohesive visual tone.
                </p>
              </div>

              <div className="p-4 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-1">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37] font-bold uppercase">
                  <Compass className="w-3.5 h-3.5" />
                  <span>Intentional Spatial Tension</span>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Generous negative space eliminates clutter and allows every core graphic element room to breathe naturally.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 2. SIX INTERACTIVE DESIGN PHILOSOPHY CARDS */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-bold">
              CORE UI/UX TENETS (EXPLORE MICRO-DEMOS):
            </span>
            <span className="font-mono text-[11px] text-red-400 font-bold">06 PHILOSOPHIES</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {CREATIVE_DATA.uiux.concepts.map((concept: DesignPrinciple) => {
              const isSelected = activeConcept === concept.id;

              return (
                <motion.div
                  key={concept.id}
                  onMouseEnter={() => setActiveConcept(concept.id)}
                  whileHover={{ y: -5 }}
                  className={`p-7 rounded-[2rem] border transition-all duration-300 flex flex-col justify-between space-y-6 cursor-default ${
                    isSelected
                      ? 'bg-[#140A0E] border-red-500/50 shadow-[0_15px_40px_rgba(220,38,38,0.2)]'
                      : 'bg-[#0E0A0D] border-white/[0.08] hover:border-red-500/30'
                  }`}
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-mono text-red-400 font-bold tracking-widest uppercase">
                        {concept.hook}
                      </span>
                      <span className="w-2 h-2 rounded-full bg-red-500" />
                    </div>

                    <h3 className="text-2xl font-black uppercase tracking-tight text-white">
                      {concept.title}
                    </h3>

                    <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                      {concept.explanation}
                    </p>
                  </div>

                  {/* Micro Animated Preview Box */}
                  <div className="pt-2">
                    {renderInteractiveDemo(concept.demoType)}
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
