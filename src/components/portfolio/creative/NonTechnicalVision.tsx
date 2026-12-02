'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Code2, 
  Mail, 
  Linkedin, 
  Github,
  ArrowRight
} from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

interface NonTechnicalVisionProps {
  onSwitchToTech: () => void;
}

export const NonTechnicalVision: React.FC<NonTechnicalVisionProps> = ({ onSwitchToTech }) => {
  return (
    <section 
      id="nontech-vision" 
      aria-label="Career Vision and Final Statement"
      className="py-14 sm:py-18 bg-[#09070A] text-white relative overflow-hidden border-t border-white/[0.06]"
    >
      {/* Background Soft Red Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[750px] h-[500px] bg-red-600/[0.035] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 sm:space-y-20 relative z-10">
        
        {/* ============================================================== */}
        {/* CAREER VISION: WHERE I'M GOING */}
        {/* ============================================================== */}
        <div className="p-8 sm:p-14 rounded-[2.5rem] bg-[#0E0A0D] border border-white/[0.08] space-y-8">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {NON_TECHNICAL_DATA.careerVision.eyebrow}
              </span>
            </div>
            <h2 className="font-nontech-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-none">
              {NON_TECHNICAL_DATA.careerVision.sectionTitle}
            </h2>
          </div>

          <p className="font-nontech-body text-base sm:text-xl text-zinc-200 font-light leading-relaxed max-w-4xl">
            {NON_TECHNICAL_DATA.careerVision.statement}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-4 border-t border-white/[0.06]">
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-1">
              <span className="font-mono text-xs font-bold text-red-400 uppercase block">Professional Growth</span>
              <p className="font-nontech-body text-xs text-zinc-400 font-light">Evolving continuously and building products with authentic user value.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-1">
              <span className="font-mono text-xs font-bold text-red-400 uppercase block">Collaboration</span>
              <p className="font-nontech-body text-xs text-zinc-400 font-light">Strengthening cross-team communication and mutual accountability.</p>
            </div>
            <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.05] space-y-1">
              <span className="font-mono text-xs font-bold text-red-400 uppercase block">Greater Responsibility</span>
              <p className="font-nontech-body text-xs text-zinc-400 font-light">Taking end-to-end ownership from conception to delivery.</p>
            </div>
          </div>
        </div>

        {/* ============================================================== */}
        {/* FINAL STATEMENT & CALL TO ACTION */}
        {/* ============================================================== */}
        <div className="text-center py-8 space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-red-600/10 border border-red-500/25 text-xs font-mono uppercase tracking-widest text-red-300">
            <Sparkles className="w-3.5 h-3.5 text-red-400" />
            <span>PERSONAL MOTTO</span>
          </div>

          <motion.h3 
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="font-nontech-heading text-3xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight leading-[1.05] text-white"
          >
            &ldquo;{NON_TECHNICAL_DATA.careerVision.finalStatement}&rdquo;
          </motion.h3>

          {/* Action CTAs */}
          <div className="pt-6 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={onSwitchToTech}
              className="px-8 py-3.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 hover:brightness-110 text-white font-mono text-xs font-black tracking-widest uppercase transition-all duration-300 shadow-[0_0_30px_rgba(220,38,38,0.35)] flex items-center gap-2.5"
            >
              <Code2 className="w-4 h-4 text-white" />
              <span>RETURN TO TECHNICAL MODE</span>
            </button>

            <a
              href="mailto:kit28.24bad163@gmail.com"
              className="px-6 py-3.5 rounded-full bg-white/[0.05] hover:bg-white/[0.1] text-zinc-200 hover:text-white font-mono text-xs font-bold tracking-widest uppercase transition-all duration-300 border border-white/10 flex items-center gap-2"
            >
              <Mail className="w-4 h-4 text-red-400" />
              <span>GET IN TOUCH</span>
            </a>
          </div>

          {/* Social Links */}
          <div className="pt-4 flex items-center justify-center gap-6 text-zinc-400 text-xs font-mono">
            <a 
              href="https://linkedin.com/in/sriprabanchan-vetriyazhagan" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-red-400 transition-colors flex items-center gap-1.5"
            >
              <Linkedin className="w-3.5 h-3.5" />
              <span>LinkedIn</span>
            </a>
            <span>•</span>
            <a 
              href="https://github.com/sri986501" 
              target="_blank" 
              rel="noopener noreferrer" 
              className="hover:text-red-400 transition-colors flex items-center gap-1.5"
            >
              <Github className="w-3.5 h-3.5" />
              <span>GitHub</span>
            </a>
          </div>
        </div>

      </div>
    </section>
  );
};
