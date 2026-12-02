'use client';

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  ArrowDownRight, 
  Code2, 
  Palette, 
  Gamepad2, 
  Layers, 
  Compass,
  ArrowRight
} from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';
import { usePortfolioMode } from '@/lib/store/usePortfolioMode';

interface NonTechnicalHeroProps {
  onExploreClick: () => void;
  onSwitchToTech: () => void;
}

export const NonTechnicalHero: React.FC<NonTechnicalHeroProps> = ({
  onExploreClick,
  onSwitchToTech,
}) => {
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const { mode, setMode } = usePortfolioMode();

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: (e.clientX / window.innerWidth - 0.5) * 16,
        y: (e.clientY / window.innerHeight - 0.5) * 16,
      });
    };
    window.addEventListener('mousemove', handleMouseMove, { passive: true });
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  return (
    <section 
      id="nontech-hero"
      aria-label="Non-Technical Experience Hero"
      className="relative min-h-[92vh] lg:min-h-[96vh] flex flex-col justify-between pt-20 sm:pt-24 pb-10 sm:pb-12 px-4 sm:px-8 lg:px-14 overflow-hidden bg-gradient-to-b from-[#130A0D] via-[#0E090B] to-[#0A0A0D] text-white selection:bg-red-600 selection:text-white"
    >
      {/* Background Subtle Red Radial Ambient Glows */}
      <div 
        className="absolute inset-0 pointer-events-none transition-transform duration-700 ease-out flex items-center justify-center overflow-hidden"
        style={{
          transform: `translate(${mousePos.x}px, ${mousePos.y}px)`,
        }}
      >
        <div className="absolute w-[600px] h-[600px] rounded-full bg-red-600/[0.12] blur-[150px] -top-20 -right-20 pointer-events-none" />
        <div className="absolute w-[500px] h-[500px] rounded-full bg-rose-700/[0.08] blur-[140px] bottom-10 -left-20 pointer-events-none" />
        
        {/* Subtle Geometric Constellation with Controlled Red Strokes */}
        <svg 
          className="absolute w-[800px] h-[800px] opacity-15 animate-[spin_200s_linear_infinite] pointer-events-none" 
          viewBox="0 0 800 800"
          fill="none"
        >
          <circle cx="400" cy="400" r="360" stroke="#EF4444" strokeWidth="1" strokeDasharray="4 12" />
          <circle cx="400" cy="400" r="260" stroke="#DC2626" strokeWidth="1" strokeDasharray="3 16" />
          <polygon points="400,100 660,550 140,550" stroke="#F87171" strokeWidth="0.8" strokeDasharray="6 14" opacity="0.3" />
          <circle cx="400" cy="400" r="4" fill="#EF4444" />
          <circle cx="660" cy="400" r="3" fill="#DC2626" />
          <circle cx="200" cy="520" r="3" fill="#B91C1C" />
        </svg>

        {/* Minimal Grid Pattern */}
        <div className="absolute inset-0 opacity-[0.025] bg-[linear-gradient(to_right,#ffffff_1px,transparent_1px),linear-gradient(to_bottom,#ffffff_1px,transparent_1px)] bg-[size:4rem_4rem] pointer-events-none" />
      </div>

      {/* 01 — FULL-HEIGHT INTEGRATED PROFILE PHOTO (Desktop & Tablet) */}
      <div 
        className="hidden md:block absolute top-0 bottom-0 right-0 w-[42%] lg:w-[45%] xl:w-[46%] h-full z-10 pointer-events-none overflow-hidden"
        aria-hidden="true"
      >
        <div className="relative w-full h-full">
          <Image
            src="/assets/images/profile.png"
            alt="Sriprabanchan V — Creative Dimension"
            fill
            priority
            sizes="(max-width: 1024px) 45vw, 46vw"
            className="object-cover"
            style={{ objectPosition: '50% 24%' }}
          />

          {/* Subtle Left-Edge Blend: Merges photo into charcoal-crimson background */}
          <div 
            className="absolute inset-y-0 left-0 w-32 lg:w-48 pointer-events-none"
            style={{
              background: 'linear-gradient(to right, #0E090B 0%, rgba(14, 9, 11, 0.7) 40%, transparent 100%)'
            }}
          />

          {/* Subtle Top & Bottom Blends */}
          <div 
            className="absolute inset-x-0 top-0 h-28 pointer-events-none"
            style={{
              background: 'linear-gradient(to bottom, #130A0D 0%, rgba(19, 10, 13, 0.4) 60%, transparent 100%)'
            }}
          />
          <div 
            className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
            style={{
              background: 'linear-gradient(to top, #0A0A0D 0%, rgba(10, 10, 13, 0.5) 60%, transparent 100%)'
            }}
          />
        </div>
      </div>

      {/* 02 — ROW 1: EXISTING NAME & IDENTITY / HEADER AREA */}
      <div className="relative z-20 w-full max-w-7xl mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
            <span className="font-mono text-[10px] sm:text-[11px] font-bold tracking-[0.25em] uppercase text-red-400">
              {NON_TECHNICAL_DATA.hero.badge}
            </span>
          </div>
          <h2 className="font-nontech-heading font-bold uppercase tracking-tight text-white leading-none text-2xl sm:text-3xl lg:text-4xl">
            SRIPRABANCHAN V
          </h2>
        </div>

        {/* Mode Tag */}
        <div className="self-start sm:self-auto flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-red-500/20 backdrop-blur-md">
          <Sparkles className="w-3.5 h-3.5 text-red-400" />
          <span className="text-[10px] font-mono tracking-widest text-zinc-300 uppercase">
            CREATIVE × NON-TECHNICAL PORTFOLIO
          </span>
        </div>
      </div>


      {/* 04 — ROW 3: MAIN HERO CONTENT */}
      <div className="relative z-20 w-full max-w-7xl mx-auto my-auto py-2 sm:py-4 flex-1 flex flex-col md:flex-row items-center md:items-stretch justify-between gap-8">
        {/* LEFT COLUMN: Headline, Supporting Line, Description & Personality */}
        <div className="w-full md:w-[60%] lg:w-[57%] xl:w-[56%] space-y-6 sm:space-y-8">
          <div className="space-y-3">
            {/* Headline */}
            <motion.h1 
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="font-nontech-heading text-5xl sm:text-6xl md:text-7xl xl:text-8xl font-black uppercase tracking-tight leading-[0.92] text-white"
            >
              MORE THAN<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-red-400">
                JUST CODE.
              </span>
            </motion.h1>

            {/* Supporting Line */}
            <motion.p 
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="font-mono text-xs sm:text-sm lg:text-base font-bold tracking-wider uppercase text-red-300/90 flex items-center gap-2 flex-wrap"
            >
              <span>{NON_TECHNICAL_DATA.hero.supportingLine}</span>
            </motion.p>
          </div>

          {/* MOBILE ONLY: Proportional Responsive Profile Photograph Block */}
          <div className="block md:hidden w-full max-w-[340px] mx-auto my-2">
            <div className="aspect-[4/5] rounded-2xl overflow-hidden shadow-[0_16px_40px_rgba(220,38,38,0.2)] border border-red-500/20 relative">
              <Image
                src="/assets/images/profile.png"
                alt="Sriprabanchan V — Creative & Non-Technical"
                fill
                priority
                sizes="(max-width: 768px) 100vw, 40vw"
                className="object-cover"
                style={{ objectPosition: '50% 24%' }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0D]/70 via-transparent to-transparent pointer-events-none" />
            </div>
          </div>

          {/* Description */}
          <motion.p 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="font-nontech-body text-sm sm:text-base lg:text-lg text-zinc-300 font-light leading-relaxed max-w-xl"
          >
            {NON_TECHNICAL_DATA.hero.description}
          </motion.p>

          {/* Action CTAs */}
          <motion.div 
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-wrap items-center gap-4 pt-2"
          >
            <button
              onClick={onExploreClick}
              className="group flex items-center gap-2.5 px-6 py-3 rounded-full bg-gradient-to-r from-red-600 via-red-500 to-rose-600 hover:brightness-110 text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 shadow-[0_10px_30px_rgba(220,38,38,0.35)]"
              aria-label="Explore creative work"
            >
              <span>{NON_TECHNICAL_DATA.hero.ctaPrimary}</span>
              <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
            </button>

            <button
              onClick={onSwitchToTech}
              className="flex items-center gap-2 px-5 py-3 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-300 hover:text-white text-xs font-mono tracking-widest uppercase transition-all duration-300 border border-white/10"
              aria-label="Switch to Technical Mode"
            >
              <Code2 className="w-3.5 h-3.5 text-[#A77CF2]" />
              <span>{NON_TECHNICAL_DATA.hero.ctaSecondary}</span>
            </button>
          </motion.div>

          {/* Small Personality Labels */}
          <div className="pt-2 space-y-2">
            <span className="font-mono text-[10px] tracking-widest uppercase text-zinc-400 block">
              CORE TRAITS &amp; MINDSET:
            </span>
            <div className="flex flex-wrap gap-2 text-[11px] font-mono">
              {NON_TECHNICAL_DATA.hero.personalityLabels.map((label) => (
                <span 
                  key={label}
                  className="px-3 py-1 rounded-full bg-white/[0.03] border border-red-500/20 text-zinc-300 hover:border-red-500/50 hover:text-white transition-colors"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 inline-block mr-1.5" />
                  {label}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Spacer for desktop layout */}
        <div className="hidden md:block md:w-[38%] lg:w-[41%] xl:w-[42%]" />
      </div>

      {/* Bottom Transition Ribbon */}
      <div className="relative z-20 w-full max-w-7xl mx-auto pt-4 border-t border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs font-mono text-zinc-400">
        <div className="flex items-center gap-3">
          <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
          <span>SCROLL TO EXPLORE DESIGN, UI/UX, GAMING, ACTIVITIES &amp; COLLABORATION</span>
        </div>
        <div className="flex items-center gap-2 text-zinc-500">
          <span>COIMBATORE, INDIA</span>
          <span>•</span>
          <span>2026 HORIZON</span>
        </div>
      </div>
    </section>
  );
};
