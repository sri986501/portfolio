'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Gamepad2, 
  Compass, 
  Zap, 
  Hourglass, 
  BrainCircuit, 
  RefreshCw, 
  Crosshair,
  Shield,
  Terminal,
  Activity
} from 'lucide-react';
import { CREATIVE_DATA, GamingPrinciple } from '@/lib/data/creativePortfolioData';

const GAMING_ICONS: Record<string, React.ElementType> = {
  Compass,
  Zap,
  Hourglass,
  BrainCircuit,
  RefreshCw,
};

export const CreativeGamingSection: React.FC = () => {
  return (
    <section 
      id="nontech-gaming" 
      aria-label="Gaming and Cognitive Strategy" 
      className="py-20 sm:py-28 lg:py-32 bg-[#09070A] text-white relative overflow-hidden"
    >
      {/* Cinematic HUD Grid Background */}
      <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(239,68,68,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.2)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-red-600/[0.035] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-24 relative z-10">
        
        {/* HUD Header */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-harry-p text-sm text-[#D4AF37] uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.gaming.eyebrow}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-zinc-400 uppercase tracking-widest px-3 py-1 rounded-full bg-white/[0.02] border border-red-500/20">
              <Crosshair className="w-3 h-3 text-red-400" />
              <span>COGNITIVE TRAINING {'//'} FREE TIME HOBBY</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <h2 className="font-road-range text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white leading-none">
                {CREATIVE_DATA.gaming.sectionTitle}
              </h2>
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <span className="text-red-400 font-bold">DISCIPLINE:</span>
                <span>STRATEGY • PATIENCE • ADAPTABILITY</span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="p-6 sm:p-8 rounded-3xl bg-[#0E0A0D] border border-red-500/20 relative overflow-hidden">
                <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                  &ldquo;{CREATIVE_DATA.gaming.supportingText}&rdquo;
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 1. TACTICAL HUD COCKPIT VISUAL (ORIGINAL GENERATED STRATEGY HUD) */}
        <div className="p-8 sm:p-12 rounded-[2.5rem] bg-gradient-to-br from-[#14080D] via-[#0E060A] to-[#080407] border border-red-500/25 shadow-2xl space-y-8">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
            <div className="flex items-center gap-3">
              <Activity className="w-4 h-4 text-red-400" />
              <span className="font-mono text-xs uppercase tracking-widest text-zinc-300 font-bold">
                TACTICAL HUD &amp; DECISION-MAKING MATRIX
              </span>
            </div>
            <div className="flex items-center gap-2 font-mono text-[11px] text-red-400">
              <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping" />
              <span>STATUS: ANALYTICAL RIGOR</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Tactical Grid Visual */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/9] rounded-2xl overflow-hidden border border-red-500/30 shadow-2xl bg-black">
                <Image
                  src="/images/non-tech/gaming-tactical-hud.jpg"
                  alt="Abstract tactical strategy HUD interface with isometric geometric grid nodes and crimson accents"
                  fill
                  sizes="(max-width: 1024px) 100vw, 58vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[11px] font-mono text-zinc-300 bg-black/70 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10">
                  <span className="text-red-400 font-bold">STRATEGY NODE // ISOMETRIC ANALYSIS</span>
                  <span className="text-zinc-400">DECISION ARCHITECTURE</span>
                </div>
              </div>
            </div>

            {/* Reusable Verified Titles & Genre Structure */}
            <div className="lg:col-span-5 space-y-4">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
                  <span className="text-white font-bold uppercase">GAMEPLAY DISCIPLINE</span>
                  <span className="text-red-400">HOBBY FOCUS</span>
                </div>
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Focusing on tactical games, puzzle mechanics, and strategic simulations that reward foresight, composure, and dynamic adaptation.
                </p>
              </div>

              {/* Reusable Section for Confirmed Games (No Fabricated Stats) */}
              <div className="p-5 rounded-2xl bg-[#0E0A0D] border border-red-500/20 space-y-3">
                <div className="flex items-center gap-2 text-xs font-mono text-[#D4AF37] font-bold uppercase tracking-wider">
                  <Terminal className="w-3.5 h-3.5" />
                  <span>CONFIRMED TITLES &amp; LOGS</span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  Ready to link verified games as confirmed. Unconfirmed ranks, competitive tags, and playtime are intentionally omitted to maintain strict portfolio authenticity.
                </p>
                <div className="flex flex-wrap gap-2 pt-1 font-mono text-[10px]">
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-zinc-300">
                    Tactical Strategy
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-zinc-300">
                    Spatial Puzzles
                  </span>
                  <span className="px-2.5 py-1 rounded-md bg-white/[0.03] border border-white/[0.08] text-zinc-300">
                    Analytical Reflexes
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. FIVE COGNITIVE DISCIPLINE CARDS ("WHAT GAMING TAUGHT ME") */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-bold">
              WHAT GAMING TAUGHT ME (5 CORE COMPETENCIES):
            </span>
            <span className="font-mono text-[11px] text-red-400 font-bold">01 — 05 DEPLOYED</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {CREATIVE_DATA.gaming.principles.map((p: GamingPrinciple) => {
              const Icon = GAMING_ICONS[p.iconName] || Gamepad2;

              return (
                <motion.div
                  key={p.id}
                  whileHover={{ y: -6, scale: 1.02 }}
                  transition={{ duration: 0.2 }}
                  className="p-6 rounded-[2rem] bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all duration-300 flex flex-col justify-between space-y-6 group cursor-default shadow-lg"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500 tracking-wider">
                        {p.telemetry}
                      </span>
                    </div>

                    <div className="space-y-1">
                      <h3 className="text-lg font-black uppercase text-white group-hover:text-red-400 transition-colors">
                        {p.title}
                      </h3>
                      <p className="text-xs font-mono text-red-300 font-bold italic">
                        &ldquo;{p.quote}&rdquo;
                      </p>
                    </div>

                    <p className="text-xs text-zinc-300 font-light leading-relaxed">
                      {p.takeaway}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-zinc-400">
                    <span>COGNITIVE IMPACT</span>
                    <span className="text-red-400 font-bold">ACTIVE</span>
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
