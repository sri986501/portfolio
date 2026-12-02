'use client';

import React from 'react';
import { 
  Compass, 
  Zap, 
  Hourglass, 
  BrainCircuit, 
  RefreshCw, 
  Crosshair, 
  Gamepad2
} from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

const CONCEPT_ICONS: Record<string, React.ElementType> = {
  Strategy: Compass,
  'Decision-Making': Zap,
  Patience: Hourglass,
  'Problem-Solving': BrainCircuit,
  Adaptability: RefreshCw,
};

export const NonTechnicalGaming: React.FC = () => {
  return (
    <section 
      id="nontech-gaming" 
      aria-label="Gaming and Hobbies"
      className="py-14 sm:py-18 bg-[#09070A] text-white relative overflow-hidden"
    >
      <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(rgba(239,68,68,0.2)_1px,transparent_1px),linear-gradient(90deg,rgba(239,68,68,0.2)_1px,transparent_1px)] bg-[size:32px_32px] pointer-events-none" />
      <div className="absolute top-1/3 left-1/3 w-[600px] h-[600px] bg-red-600/[0.03] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-20 relative z-10">
        
        {/* Header */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {NON_TECHNICAL_DATA.gaming.eyebrow}
              </span>
            </div>
            <div className="hidden sm:flex items-center gap-2 font-mono text-[10px] text-zinc-400 uppercase tracking-widest px-3 py-1 rounded-full bg-white/[0.02] border border-red-500/20">
              <Crosshair className="w-3 h-3 text-red-400" />
              <span>COGNITIVE DISCIPLINES {'//'} FREE-TIME HOBBY</span>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5 space-y-3">
              <h2 className="font-nontech-heading text-5xl sm:text-6xl font-black uppercase tracking-tight text-white leading-none">
                {NON_TECHNICAL_DATA.gaming.sectionTitle}
              </h2>
              <div className="flex items-center gap-2 font-mono text-xs text-zinc-400">
                <span className="text-red-400 font-bold">FOCUS:</span>
                <span>STRATEGY • PATIENCE • ADAPTABILITY</span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="p-7 sm:p-9 rounded-[2rem] bg-[#12080C] border border-red-500/20 relative shadow-2xl">
                <p className="font-nontech-body text-base sm:text-lg text-zinc-200 font-light leading-relaxed">
                  {NON_TECHNICAL_DATA.gaming.quote}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* 5 Gaming Concepts */}
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <span className="font-mono text-xs text-zinc-400 uppercase tracking-widest font-bold">
              WHAT GAMING REINFORCES (5 CONCEPTS):
            </span>
            <span className="font-mono text-[11px] text-red-400">01 — 05</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6">
            {NON_TECHNICAL_DATA.gaming.concepts.map((concept, idx) => {
              const Icon = CONCEPT_ICONS[concept.name] || Gamepad2;

              return (
                <div
                  key={concept.name}
                  className="p-6 rounded-[2rem] bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/50 hover:bg-[#140A0E] transition-all duration-300 flex flex-col justify-between space-y-6 group cursor-default shadow-lg"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <div className="w-10 h-10 rounded-xl bg-red-600/15 border border-red-500/30 text-red-400 flex items-center justify-center group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500 tracking-wider">
                        0{idx + 1}
                      </span>
                    </div>

                    <h3 className="font-nontech-heading text-lg font-bold uppercase tracking-tight text-white group-hover:text-red-400 transition-colors">
                      {concept.name}
                    </h3>

                    <p className="font-nontech-body text-xs text-zinc-300 leading-relaxed font-light">
                      {concept.description}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/[0.05] flex items-center justify-between text-[10px] font-mono text-zinc-500">
                    <span>DISCIPLINE</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
