'use client';

import React from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Globe, 
  Users, 
  Trophy, 
  Sparkles, 
  CheckCircle2, 
  ArrowUpRight, 
  Code2, 
  Terminal,
  BookOpen
} from 'lucide-react';

export const TechnicalCommunitySection: React.FC = () => {
  const shouldReduceMotion = useReducedMotion();
  const easeCurve = [0.22, 1, 0.36, 1] as const;

  const verifiedInitiatives = [
    {
      id: 'mentorship',
      order: '01',
      title: 'Peer Mentorship',
      focus: 'Foundational data structures, time complexity analysis, and recursion problem-solving for junior student cohorts.'
    },
    {
      id: 'awareness',
      order: '02',
      title: 'Contest Awareness',
      focus: 'Onboarding student teams onto collegiate contest qualifier tracks and organizing weekly competitive coding drives.'
    },
    {
      id: 'editorial',
      order: '03',
      title: 'Editorial Analysis',
      focus: 'Facilitating post-contest review circles to break down optimal sub-second algorithmic solutions and trade-offs.'
    }
  ];

  return (
    <section 
      id="community" 
      aria-label="ICPC Ambassador and Community Impact"
      className="py-16 sm:py-20 lg:py-24 bg-[#090A0C] text-white relative overflow-hidden border-t border-white/[0.08]"
    >
      {/* Background Radial Glow */}
      <div 
        className="absolute top-1/2 right-1/4 w-[500px] h-[500px] bg-violet-600/[0.05] rounded-full blur-[160px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10 sm:space-y-12 relative z-10">
        
        {/* Section Header: Compact & Strong */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A77CF2] animate-pulse" />
            <span className="font-mono text-[11px] text-[#A77CF2] uppercase tracking-[0.25em] font-semibold">
              08 — COMMUNITY &amp; ADVOCACY
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            ICPC Ambassador <span className="text-[#A77CF2]">&amp;</span> Community Impact
          </h2>
          {/* Strict 1-sentence intro (<=15 words) */}
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Promoting algorithmic rigor and competitive programming awareness across campus developer cohorts.
          </p>
        </div>

        {/* Feature Spotlight Card with Animated Orbit Motif */}
        <motion.div
          initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-40px' }}
          transition={{ duration: 0.6, ease: easeCurve }}
          className="relative rounded-3xl bg-gradient-to-br from-[#14121E] via-[#0F0E16] to-[#0A0A0E] border border-violet-500/25 p-6 sm:p-8 lg:p-10 shadow-2xl overflow-hidden group hover:border-[#A77CF2]/50 transition-all duration-300"
        >
          {/* Subtle Animated Orbit Ring Motif in Background */}
          <div 
            className="absolute -right-20 -bottom-20 w-80 h-80 sm:w-96 sm:h-96 pointer-events-none opacity-20 group-hover:opacity-35 transition-opacity duration-700"
            aria-hidden="true"
          >
            {/* Outer Orbit */}
            <motion.div 
              animate={shouldReduceMotion ? {} : { rotate: 360 }}
              transition={{ duration: 32, repeat: Infinity, ease: 'linear' }}
              className="w-full h-full rounded-full border border-dashed border-[#A77CF2] relative"
            >
              <div className="absolute top-0 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#A77CF2] shadow-[0_0_8px_#A77CF2]" />
            </motion.div>
            {/* Inner Orbit */}
            <motion.div 
              animate={shouldReduceMotion ? {} : { rotate: -360 }}
              transition={{ duration: 20, repeat: Infinity, ease: 'linear' }}
              className="absolute inset-8 rounded-full border border-violet-400/40 relative"
            >
              <div className="absolute bottom-0 right-1/4 w-1.5 h-1.5 rounded-full bg-violet-300 shadow-[0_0_6px_#A77CF2]" />
            </motion.div>
          </div>

          <div className="relative z-10 space-y-6 sm:space-y-8">
            
            {/* Header: Verified Appointment Badges */}
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 border-b border-white/[0.06] pb-5">
              <div className="flex items-center gap-2 px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/30 text-[#A77CF2] font-mono text-[11px] uppercase tracking-wider font-semibold w-fit">
                <Globe className="w-3.5 h-3.5" />
                <span>OFFICIAL STUDENT AMBASSADOR</span>
              </div>
              <span className="font-mono text-xs text-zinc-400">
                KIT-Coimbatore Campus Chapter
              </span>
            </div>

            {/* Core Spotlight Statement */}
            <div className="space-y-2.5 max-w-3xl">
              <h3 className="text-xl sm:text-2xl lg:text-3xl font-black uppercase text-white tracking-tight leading-snug">
                Demystifying Competitive Programming on Campus
              </h3>
              <p className="text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                Appointed as the student liaison for the International Collegiate Programming Contest (ICPC). Focusing on building structured problem-solving cohorts, lowering the entry barrier to algorithmic thinking, and driving consistent student participation in rated programming contests.
              </p>
            </div>

            {/* 3 Compact Genuine Initiative Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 sm:gap-4">
              {verifiedInitiatives.map((item) => (
                <div 
                  key={item.id}
                  className="p-4 rounded-2xl bg-white/[0.025] border border-white/[0.06] hover:border-violet-500/30 transition-colors space-y-1.5"
                >
                  <div className="flex items-center justify-between text-zinc-500 font-mono text-[10px]">
                    <span className="text-[#A77CF2] font-semibold">INITIATIVE {item.order}</span>
                    <span className="w-1.5 h-1.5 rounded-full bg-[#A77CF2]/50" />
                  </div>
                  <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-tight">
                    {item.title}
                  </h4>
                  <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                    {item.focus}
                  </p>
                </div>
              ))}
            </div>

            {/* Footer Bar: Verification Status & Cross-link */}
            <div className="pt-4 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 text-xs">
              <div className="flex items-center gap-2 text-[#A77CF2] font-mono text-[11px]">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Confirmed campus ambassador role &amp; verified peer mentoring initiatives.</span>
              </div>

              <a
                href="#competitive"
                className="inline-flex items-center gap-1.5 font-mono text-[11px] text-zinc-400 hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A77CF2] rounded py-1 px-2 border border-white/5 hover:border-white/20 self-start sm:self-auto"
              >
                <span>EXPLORE ALGORITHMIC PROFILES</span>
                <ArrowUpRight className="w-3.5 h-3.5 text-[#A77CF2]" />
              </a>
            </div>

          </div>
        </motion.div>

      </div>
    </section>
  );
};
