'use client';

import React from 'react';

export const ManifestoSection: React.FC = () => {
  return (
    <section 
      id="manifesto" 
      aria-label="Manifesto"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Subtle Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[400px] bg-[#A77CF2]/[0.04] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-12">
        {/* Editorial Section Number */}
        <div className="flex items-center gap-3">
          <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
          <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#A77CF2] uppercase font-bold">
            01 — PHILOSOPHY
          </span>
        </div>

        {/* Large Editorial Manifesto Typography */}
        <div className="space-y-4 sm:space-y-6">
          <h2 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tighter leading-[0.92] select-none">
            <span className="block text-zinc-400 hover:text-white transition-colors duration-300">
              TECHNICAL <span className="text-[#A77CF2]">DEPTH.</span>
            </span>
            <span className="block text-zinc-400 hover:text-white transition-colors duration-300">
              CREATIVE <span className="text-[#A77CF2]">INSTINCT.</span>
            </span>
            <span className="block text-white hover:text-[#A77CF2] transition-colors duration-300">
              REAL <span className="text-[#A77CF2]">PRODUCTS.</span>
            </span>
          </h2>
        </div>

        {/* Brief Editorial Supporting Thought */}
        <div className="pt-6 sm:pt-10 border-t border-white/[0.06] flex flex-col md:flex-row md:items-end justify-between gap-6 font-mono text-xs text-zinc-400">
          <p className="max-w-2xl leading-relaxed text-zinc-300 text-sm sm:text-base font-light">
            &ldquo;I build intelligent systems with engineering discipline, but I also care about how those systems look, feel and communicate.&rdquo;
          </p>
          <div className="text-[11px] uppercase tracking-widest text-zinc-500 font-semibold">
            SRIPRABANCHAN V / PORTFOLIO DIRECTORY
          </div>
        </div>
      </div>
    </section>
  );
};
