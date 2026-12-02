'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { ArrowDownRight, Code2, Sparkles } from 'lucide-react';

interface HeroSectionProps {
  onOpenTerminal?: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenTerminal }) => {
  const scrollToSection = (selector: string) => {
    const el = document.querySelector(selector);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section 
      id="home"
      aria-label="Sriprabanchan V — Technical Hero"
      className="relative w-full min-h-[100svh] min-h-[100vh] flex flex-col justify-between overflow-hidden bg-tech-hero text-white selection:bg-[#A77CF2] selection:text-black"
    >
      {/* ==================================================================== */}
      {/* 00 — ATMOSPHERIC GRADIENT OVERLAYS                                   */}
      {/* Enhances contrast and preserves the open negative space for text    */}
      {/* ==================================================================== */}

      {/* Desktop Horizontal Gradient: Soft dark violet scrim across the right half */}
      <div 
        className="hidden lg:block absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: 'linear-gradient(to right, transparent 0%, rgba(13, 8, 24, 0.12) 34%, rgba(13, 8, 24, 0.68) 56%, rgba(9, 10, 12, 0.92) 82%, #090A0C 100%)'
        }}
      />

      {/* Mobile & Tablet Vertical Gradient: Keeps head clearly visible while darkening the lower text zone */}
      <div 
        className="block lg:hidden absolute inset-0 pointer-events-none z-[1]"
        style={{
          background: 'linear-gradient(to bottom, rgba(9, 10, 12, 0.45) 0%, transparent 22%, rgba(13, 8, 24, 0.6) 48%, rgba(9, 10, 12, 0.94) 75%, #090A0C 100%)'
        }}
      />

      {/* Top Ambient Vignette: Softens top edge behind navigation */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/60 via-black/25 to-transparent pointer-events-none z-[1]" />

      {/* Bottom Ambient Fade: Seamless handoff to the Manifesto section */}
      <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-[#090A0C] via-[#090A0C]/80 to-transparent pointer-events-none z-[1]" />

      {/* Subtle Violet Accent Glow in the right corner */}
      <div className="hidden lg:block absolute -top-24 -right-24 w-[500px] h-[500px] rounded-full bg-violet-600/[0.12] blur-[140px] pointer-events-none z-[1]" />

      {/* ==================================================================== */}
      {/* 01 — TOP HEADER / IDENTITY ROW                                       */}
      {/* ==================================================================== */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-24 sm:pt-28 px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        {/* Identity Title Block */}
        <motion.div 
          initial={{ opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-1"
        >
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-violet-400 animate-pulse" />
            <span className="font-mono text-[11px] sm:text-xs font-bold tracking-[0.22em] uppercase text-violet-300">
              AI &amp; DATA SCIENCE
            </span>
          </div>
          <h2 
            className="font-black uppercase tracking-tight text-white leading-none select-none drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]"
            style={{ fontSize: 'clamp(22px, 3.2vw, 40px)' }}
          >
            SRIPRABANCHAN V
          </h2>
        </motion.div>

        {/* Availability Badge */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="flex items-center gap-2 text-[10px] sm:text-[11px] font-mono tracking-widest uppercase px-3.5 py-1.5 rounded-full bg-black/60 text-white/90 border border-violet-500/30 backdrop-blur-md shadow-lg shadow-black/50"
        >
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
          <span>OPEN TO ROLES • 2026</span>
        </motion.div>
      </div>

      {/* ==================================================================== */}
      {/* 02 — MAIN HERO CONTENT: PERSON ON LEFT, CONTENT IN OPEN RIGHT SPACE */}
      {/* ==================================================================== */}
      <div className="relative z-10 w-full max-w-7xl mx-auto my-auto py-8 sm:py-12 px-4 sm:px-8 lg:px-14 flex-1 flex flex-col lg:flex-row items-center lg:items-center justify-between gap-8">
        
        {/* LEFT COLUMN: Open negative space on desktop preserving the portrait */}
        <div 
          className="hidden lg:block lg:w-[44%] xl:w-[46%] pointer-events-none" 
          aria-hidden="true" 
        />

        {/* RIGHT COLUMN: Hero typography, tagline, skill tags, & action CTA */}
        <motion.div 
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="w-full lg:w-[56%] xl:w-[54%] flex flex-col justify-center space-y-6 sm:space-y-7 lg:pl-6 text-left"
        >
          {/* Main Headline: BUILD. THINK. CREATE. */}
          <div className="space-y-1">
            <h1 
              className="font-black uppercase tracking-tighter leading-[0.88] select-none drop-shadow-[0_4px_24px_rgba(0,0,0,0.9)]"
              style={{
                fontSize: 'clamp(48px, 7.2vw, 110px)'
              }}
            >
              <span className="block text-white transition-transform duration-300 hover:translate-x-2">
                BUILD.
              </span>
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-violet-200 via-purple-300 to-violet-400 transition-transform duration-300 hover:translate-x-2">
                THINK.
              </span>
              <span className="block text-white/95 transition-transform duration-300 hover:translate-x-2">
                CREATE.
              </span>
            </h1>
          </div>

          {/* Subtitle & Role */}
          <div className="space-y-3 border-l-2 border-violet-500/50 pl-4 sm:pl-5">
            <div className="font-mono text-xs sm:text-sm font-bold tracking-[0.2em] uppercase text-violet-300 flex items-center gap-2">
              <span>FULL STACK AI ENGINEER</span>
              <span className="text-violet-400/80">×</span>
              <span className="text-white/90">CREATIVE TECHNOLOGIST</span>
            </div>

            <p className="text-sm sm:text-base text-zinc-200/90 font-normal leading-relaxed max-w-xl">
              &ldquo;Building intelligent, scalable applications by combining Full Stack Development, AI and Problem Solving.&rdquo;
            </p>
          </div>

          {/* Skill Pills */}
          <div className="flex flex-wrap gap-2 pt-1 font-mono text-[11px] sm:text-xs">
            {['Python Full Stack', 'AI / ML', 'Generative AI', 'Creative Technology'].map((pill) => (
              <span 
                key={pill}
                className="px-3 py-1 rounded-full bg-violet-950/70 hover:bg-violet-900/80 text-violet-200 border border-violet-500/30 backdrop-blur-md transition-colors shadow-sm"
              >
                {pill}
              </span>
            ))}
          </div>

          {/* CTAs: EXPLORE WORK & OPTIONAL TERMINAL */}
          <div className="pt-2 flex flex-wrap items-center gap-3 sm:gap-4">
            {/* Primary Action Button */}
            <button
              onClick={() => scrollToSection('#manifesto')}
              className="group flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-violet-600 via-purple-600 to-indigo-600 hover:brightness-110 text-white text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_0_25px_rgba(139,92,246,0.5)] active:scale-95 cursor-pointer"
              aria-label="Explore work"
            >
              <span>EXPLORE WORK</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>

            {/* Optional Terminal Button */}
            {onOpenTerminal && (
              <button
                onClick={onOpenTerminal}
                className="group flex items-center gap-2 px-4 py-3 rounded-full bg-black/60 hover:bg-black/80 text-zinc-300 hover:text-white text-xs font-mono tracking-widest uppercase border border-violet-500/30 backdrop-blur-md transition-all duration-300 cursor-pointer"
                aria-label="Open Interactive Terminal"
                title="Open Interactive Terminal (Ctrl + `)"
              >
                <Code2 className="w-3.5 h-3.5 text-violet-400 group-hover:text-violet-300 transition-colors" />
                <span>TERMINAL</span>
                <span className="text-[10px] text-zinc-500 hidden sm:inline ml-0.5 font-sans">^`</span>
              </button>
            )}
          </div>
        </motion.div>
      </div>

      {/* Bottom spacer ensures proper padding before section transition */}
      <div className="relative z-10 w-full h-4 sm:h-8" />
    </section>
  );
};
