'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ArrowDown, 
  Sparkles, 
  Mail, 
  Code2, 
  Compass,
  ArrowDownRight
} from 'lucide-react';
import { CREATIVE_DATA } from '@/lib/data/creativePortfolioData';

interface CreativeHeroSectionProps {
  onExploreClick: () => void;
  onSwitchToTech: () => void;
}

export const CreativeHeroSection: React.FC<CreativeHeroSectionProps> = ({
  onExploreClick,
  onSwitchToTech,
}) => {
  const handleContactClick = () => {
    const contactSection = document.getElementById('nontech-vision');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      window.location.href = 'mailto:kit28.24bad163@gmail.com';
    }
  };

  return (
    <section 
      id="nontech-hero"
      aria-label="Creative Dimension Hero — Beyond Code"
      className="relative w-full min-h-[100svh] min-h-[100vh] flex flex-col justify-between overflow-hidden bg-[#0A070B] text-white selection:bg-red-600 selection:text-white bg-nontech-sunset"
    >
      {/* Subtle Atmospheric Gradient Overlay (Preserving the rich sunset glow while ensuring text readability) */}
      <div 
        className="absolute inset-0 pointer-events-none z-0 bg-gradient-to-b from-black/45 via-black/10 to-[#0A070B]/95" 
      />

      {/* Top Ambient Vignette Corners */}
      <div className="absolute top-0 left-0 right-0 h-32 bg-gradient-to-b from-black/60 to-transparent pointer-events-none z-0" />
      <div className="absolute bottom-0 left-0 right-0 h-40 bg-gradient-to-t from-[#0A070B] via-[#0A070B]/70 to-transparent pointer-events-none z-0" />

      {/* ==================================================================== */}
      {/* TOP HEADER: Subtle Identity & Creative Dimension Tag */}
      {/* ==================================================================== */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pt-24 sm:pt-28 px-4 sm:px-8 lg:px-14 flex items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-red-500 animate-pulse" />
            <span className="font-harry-p text-xs sm:text-sm tracking-[0.22em] text-[#D4AF37] uppercase font-bold">
              DIMENSION II • BEYOND CODE
            </span>
          </div>
          <h1 className="font-mono text-sm sm:text-base font-black tracking-widest text-white uppercase drop-shadow-[0_2px_10px_rgba(0,0,0,0.9)]">
            SRIPRABANCHAN V
          </h1>
        </div>

        {/* Ambient Creative Badge */}
        <div className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-black/60 border border-red-500/30 backdrop-blur-md shadow-lg shadow-black/50">
          <Sparkles className="w-3.5 h-3.5 text-[#D4AF37]" />
          <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-200 uppercase">
            CREATIVE VISUAL REALM
          </span>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* CENTER VIEWPORT: Intentional Breathing Space */}
      {/* Preserves the original composition, sunset horizon, and built-in artwork */}
      {/* ==================================================================== */}
      <div className="relative z-10 flex-1 flex items-center justify-center pointer-events-none px-4">
        {/* We intentionally keep this area completely open so the person looking toward the sunset, */}
        {/* the "Beyond Code" calligraphy, and all built-in artwork shine unobstructed. */}
      </div>

      {/* ==================================================================== */}
      {/* BOTTOM ACTION BAR: Fluid CTAs & Scroll Cue */}
      {/* ==================================================================== */}
      <div className="relative z-10 w-full max-w-7xl mx-auto pb-8 sm:pb-12 px-4 sm:px-8 lg:px-14 flex flex-col items-center gap-6">
        
        {/* Floating Action Buttons */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 p-2 rounded-full bg-black/60 backdrop-blur-xl border border-red-500/30 shadow-[0_15px_40px_rgba(0,0,0,0.8)]"
        >
          {/* Primary Explore Button */}
          <button
            onClick={onExploreClick}
            className="group flex items-center gap-2 px-6 py-2.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:brightness-110 text-white text-xs font-mono font-bold tracking-widest uppercase transition-all duration-300 shadow-[0_0_25px_rgba(220,38,38,0.5)] cursor-pointer active:scale-95"
            aria-label="Explore the creative gallery"
          >
            <span>EXPLORE THE GALLERY</span>
            <ArrowDownRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform" />
          </button>

          {/* Contact Me Button */}
          <button
            onClick={handleContactClick}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.06] hover:bg-white/[0.14] text-zinc-200 hover:text-white text-xs font-mono font-semibold tracking-widest uppercase transition-all duration-300 border border-white/15 cursor-pointer active:scale-95"
            aria-label="Contact Sriprabanchan"
          >
            <Mail className="w-3.5 h-3.5 text-red-400" />
            <span>CONTACT</span>
          </button>

          {/* Switch to Technical Mode */}
          <button
            onClick={onSwitchToTech}
            className="flex items-center gap-2 px-5 py-2.5 rounded-full bg-white/[0.04] hover:bg-white/[0.1] text-zinc-300 hover:text-white text-xs font-mono font-semibold tracking-widest uppercase transition-all duration-300 border border-white/10 cursor-pointer active:scale-95"
            aria-label="Switch to Technical Portfolio Mode"
          >
            <Code2 className="w-3.5 h-3.5 text-[#A77CF2]" />
            <span>TECHNICAL MODE</span>
          </button>
        </motion.div>

        {/* Subtle Scroll Cue */}
        <motion.div 
          animate={{ y: [0, 5, 0] }}
          transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          onClick={onExploreClick}
          className="flex items-center gap-2 text-[10px] font-mono tracking-[0.25em] text-zinc-400 hover:text-white cursor-pointer uppercase transition-colors"
        >
          <span>SCROLL TO EXPLORE ARCHIVE</span>
          <ArrowDown className="w-3 h-3 text-red-400" />
        </motion.div>

      </div>
    </section>
  );
};
