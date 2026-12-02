'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  TrendingUp, 
  Code2, 
  Mail, 
  Linkedin, 
  Github, 
  Phone, 
  MapPin,
  Compass
} from 'lucide-react';
import { CREATIVE_DATA } from '@/lib/data/creativePortfolioData';

interface CreativeVisionEdgeProps {
  onSwitchToTech: () => void;
}

export const CreativeVisionEdge: React.FC<CreativeVisionEdgeProps> = ({ onSwitchToTech }) => {
  return (
    <section 
      id="nontech-vision" 
      aria-label="Career Vision and Final Statement" 
      className="py-20 sm:py-28 lg:py-32 bg-[#0C080B] text-white relative overflow-hidden border-t border-white/[0.06]"
    >
      {/* Background Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[500px] bg-red-600/[0.035] rounded-full blur-[190px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-24 sm:space-y-32 relative z-10">
        
        {/* ============================================================== */}
        {/* 24 — PERSONAL GROWTH: ALWAYS IMPROVING */}
        {/* ============================================================== */}
        <div className="p-8 sm:p-14 rounded-[2.5rem] bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/30 transition-all space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-red-400" />
              <span className="font-harry-p text-sm text-[#D4AF37] uppercase tracking-widest font-bold">
                {CREATIVE_DATA.growth.eyebrow}
              </span>
            </div>
            <h2 className="font-road-range text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white">
              {CREATIVE_DATA.growth.sectionTitle}
            </h2>
          </div>

          <div className="space-y-4 max-w-3xl">
            <div className="font-mono text-sm text-red-400 uppercase tracking-wider font-bold">
              CURRENT FOCUS: {CREATIVE_DATA.growth.focusArea}
            </div>
            <p className="text-base sm:text-lg text-zinc-300 font-light leading-relaxed">
              {CREATIVE_DATA.growth.message}
            </p>
          </div>

          {/* Growth Visual Flow */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-4 border-t border-white/[0.06]">
            {CREATIVE_DATA.growth.roadmap.map((stage, sIdx) => (
              <div key={stage.label} className="p-4 rounded-2xl bg-white/[0.02] border border-red-500/15 space-y-2">
                <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-widest block">
                  STAGE 0{sIdx + 1}
                </span>
                <span className="text-xs font-mono font-bold text-red-400 uppercase block">
                  {stage.step}
                </span>
                <p className="text-xs text-white font-medium">
                  {stage.label}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 25 — CAREER VISION: WHERE I'M GOING */}
        {/* ============================================================== */}
        <div className="space-y-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-harry-p text-sm text-[#D4AF37] uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.careerVision.eyebrow}
              </span>
            </div>
            <h3 className="font-road-range text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-none">
              {CREATIVE_DATA.careerVision.sectionTitle}
            </h3>
            <p className="text-base sm:text-lg text-zinc-300 font-light max-w-3xl leading-relaxed">
              {CREATIVE_DATA.careerVision.text}
            </p>
          </div>

          {/* Career Path: NOW → LEARN → BUILD → EXPERIENCE → LEAD */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {CREATIVE_DATA.careerVision.trajectory.map((step, idx) => (
              <div 
                key={step.phase}
                className="p-6 rounded-3xl bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all space-y-3 group cursor-default"
              >
                <div className="flex items-center justify-between font-mono text-xs">
                  <span className="font-black text-red-400 text-base">{step.phase}</span>
                  <span className="text-zinc-500">0{idx + 1}</span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed">
                  {step.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 26 — WHAT MAKES ME DIFFERENT: MY EDGE & RESTRAINED ART ACCENT */}
        {/* ============================================================== */}
        <div className="p-8 sm:p-14 lg:p-18 rounded-[2.5rem] bg-gradient-to-br from-[#180C11] via-[#10080C] to-[#0A0608] border border-red-500/25 shadow-2xl space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-red-400" />
                  <span className="font-mono text-xs text-red-400 uppercase tracking-widest font-bold">
                    {CREATIVE_DATA.differentiator.eyebrow}
                  </span>
                </div>
                <h3 className="font-road-range text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white">
                  {CREATIVE_DATA.differentiator.sectionTitle}
                </h3>
                <p className="text-base sm:text-xl text-zinc-200 font-light leading-relaxed">
                  &ldquo;{CREATIVE_DATA.differentiator.text}&rdquo;
                </p>
              </div>

              {/* Dual Advantage Formula */}
              <div className="flex flex-wrap items-center gap-2 sm:gap-4 font-mono text-xs sm:text-sm font-black tracking-wider uppercase pt-2">
                {CREATIVE_DATA.differentiator.formula.map((item, fIdx) => (
                  <React.Fragment key={item.label}>
                    <span className="px-4 py-2 rounded-2xl bg-white/[0.04] border border-red-500/20 text-white">
                      {item.label}
                    </span>
                    {fIdx < CREATIVE_DATA.differentiator.formula.length - 1 && (
                      <span className="text-red-500 font-black text-lg">+</span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>

            {/* Restrained Abstract Visual Accent (Personal Vision) */}
            <div className="lg:col-span-5">
              <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-red-500/20 shadow-2xl bg-black">
                <Image
                  src="/images/non-tech/vision-abstract-accent.jpg"
                  alt="Minimalist abstract visual art featuring dark crimson and charcoal flowing ribbon in black void with golden rim light"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono text-zinc-300 bg-black/60 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                  <span className="text-[#D4AF37]">CONVERGENCE</span>
                  <span className="text-zinc-400">LOGIC × AESTHETICS</span>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* ============================================================== */}
        {/* 27 — FINAL PERSONAL STATEMENT & VERIFIED CONTACT LINKS */}
        {/* ============================================================== */}
        <div className="text-center py-10 sm:py-14 space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/25 text-xs font-harry-p uppercase tracking-widest text-[#D4AF37]">
            <span>CONCLUSION</span>
            <span>•</span>
            <span className="text-red-400 font-bold">THE CREATIVE DIMENSION PHILOSOPHY</span>
          </div>

          <motion.h4 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-road-range text-3xl sm:text-5xl lg:text-6xl uppercase tracking-tight leading-[1.05] text-white"
          >
            &ldquo;{CREATIVE_DATA.differentiator.closingStatement}&rdquo;
          </motion.h4>

          {/* Action CTAs & Working Contacts */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onSwitchToTech}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-700 hover:brightness-110 text-white font-mono text-xs font-black tracking-widest uppercase transition-all duration-300 shadow-[0_0_30px_rgba(220,38,38,0.4)] flex items-center gap-2 cursor-pointer active:scale-95"
            >
              <Code2 className="w-4 h-4 text-white" />
              <span>RETURN TO TECHNICAL MODE</span>
            </button>

            <a
              href="mailto:sri592007@gmail.com"
              className="px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 hover:text-white font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 border border-white/10 flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-red-400" />
              <span>GET IN TOUCH</span>
            </a>
          </div>

          {/* Verified Social & Contact Channels */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-6 text-zinc-400 text-xs font-mono border-t border-white/[0.08]">
            <a 
              href="mailto:sri592007@gmail.com" 
              className="hover:text-red-400 transition-colors flex items-center gap-1.5"
            >
              <Mail className="w-3.5 h-3.5 text-red-400" />
              <span>sri592007@gmail.com</span>
            </a>
            <span>•</span>
            <a 
              href="tel:+916381168356" 
              className="hover:text-red-400 transition-colors flex items-center gap-1.5"
            >
              <Phone className="w-3.5 h-3.5 text-red-400" />
              <span>+91 6381168356</span>
            </a>
            <span>•</span>
            <a 
              href="https://linkedin.com/in/sriprabanchan-vetriyazhagan" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-red-400 transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5 text-red-400" />
              <span>LinkedIn</span>
            </a>
            <span>•</span>
            <a 
              href="https://github.com/sri986501" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-red-400 transition-colors flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5 text-red-400" />
              <span>GitHub</span>
            </a>
            <span>•</span>
            <span className="flex items-center gap-1 text-zinc-500">
              <MapPin className="w-3.5 h-3.5 text-red-400" />
              <span>Coimbatore, India</span>
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
