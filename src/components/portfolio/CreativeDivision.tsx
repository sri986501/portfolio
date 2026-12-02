'use client';

import React from 'react';
import Image from 'next/image';
import { 
  ArrowUpRight, 
  Sparkles, 
  Layers, 
  Palette, 
  Compass, 
  Cpu, 
  Lightbulb, 
  MoveRight,
  Code2
} from 'lucide-react';

interface SpecializationItem {
  number: string;
  title: string;
  deliverables: string[];
}

const SPECIALIZATIONS: SpecializationItem[] = [
  {
    number: '01',
    title: 'POSTER DESIGN',
    deliverables: ['Event posters', 'Hackathon posters', 'Technical posters', 'Social media creatives']
  },
  {
    number: '02',
    title: 'UI / UX',
    deliverables: ['Interface concepts', 'Landing pages', 'Product interfaces', 'Visual systems']
  },
  {
    number: '03',
    title: 'VISUAL COMMUNICATION',
    deliverables: ['Typography', 'Composition', 'Color direction', 'Information hierarchy']
  },
  {
    number: '04',
    title: 'CREATIVE TECHNOLOGY',
    deliverables: ['Design + Development', 'Motion', 'Interactive visuals', 'AI-assisted creative workflows']
  }
];

const DESIGN_STEPS = [
  {
    number: '01',
    name: 'IDEA',
    description: 'Understand the purpose, audience, and core technical message.'
  },
  {
    number: '02',
    name: 'DIRECTION',
    description: 'Choose typography hierarchy, spatial composition, and harmonic color palette.'
  },
  {
    number: '03',
    name: 'DESIGN',
    description: 'Build the visual system, establish tension, and polish micro-details.'
  },
  {
    number: '04',
    name: 'DELIVER',
    description: 'Turn the concept into a production-ready, captivating visual asset.'
  }
];

const CREATIVE_TOOLS = [
  'Figma',
  'Canva',
  'Adobe Photoshop',
  'Adobe Illustrator',
  'HTML',
  'CSS',
  'JavaScript',
  'Next.js',
  'Antigravity',
  'Cursor',
  'VS Code'
];

interface CreativeDivisionProps {
  onSwitchToNonTech?: () => void;
}

export const CreativeDivision: React.FC<CreativeDivisionProps> = ({ onSwitchToNonTech }) => {
  return (
    <section 
      id="creative" 
      aria-label="Creative Division"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Soft Ambient Radial Backlight */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[800px] h-[500px] bg-[#A77CF2]/[0.035] rounded-full blur-[190px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16 sm:space-y-20">
        
        {/* ================================================== */}
        {/* 18 & 19 — CREATIVE TRANSITION & HERO */}
        {/* ================================================== */}
        <div className="space-y-8">
          {/* Transition indicator */}
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
            <div className="flex items-center gap-2 font-mono text-[11px] sm:text-xs tracking-[0.25em] uppercase font-bold text-zinc-400">
              <span className="text-zinc-500">TECHNICAL</span>
              <span className="text-[#A77CF2]">↓</span>
              <span className="text-[#A77CF2]">04 — CREATIVE DIVISION</span>
            </div>
          </div>

          <h2 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tighter leading-[0.88] select-none">
            CODE<br />
            MEETS<br />
            <span className="text-[#A77CF2] hover:text-white transition-colors duration-300">
              VISUALS.
            </span>
          </h2>

          <p className="text-lg sm:text-xl lg:text-2xl text-zinc-300 max-w-2xl font-light leading-relaxed">
            &ldquo;Engineering solves how it works. Design shapes how it feels.&rdquo;
          </p>

          <div className="flex flex-wrap gap-2.5 font-mono text-xs pt-2">
            {['POSTER DESIGN', 'UI / UX', 'VISUAL COMMUNICATION', 'CREATIVE TECHNOLOGY'].map((cat) => (
              <span key={cat} className="px-3.5 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300">
                {cat}
              </span>
            ))}
          </div>
        </div>

        {/* ================================================== */}
        {/* 20 — CREATIVE PROFILE */}
        {/* ================================================== */}
        <div className="rounded-[2.5rem] bg-[#0E1015]/90 border border-white/[0.08] p-8 sm:p-14 lg:p-18 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-3">
            <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A77CF2] font-bold block">
              DESIGN PHILOSOPHY
            </span>
            <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight leading-[0.95]">
              DESIGN IS<br />
              <span className="text-zinc-500">ANOTHER WAY</span><br />
              I THINK.
            </h3>
          </div>

          <div className="lg:col-span-7 space-y-6 text-zinc-300 font-light text-base sm:text-lg leading-relaxed">
            <p>
              &ldquo;I enjoy translating ideas into visual experiences through poster design, UI/UX and creative digital compositions.
            </p>
            <p>
              My technical background helps me approach design with structure, while visual design helps me communicate technology more clearly.&rdquo;
            </p>
          </div>
        </div>

        {/* ================================================== */}
        {/* 21 — CREATIVE SPECIALIZATIONS (01 to 04) */}
        {/* ================================================== */}
        <div className="space-y-8">
          <div className="font-mono text-xs text-[#A77CF2] uppercase tracking-[0.2em] font-bold">
            CREATIVE SPECIALIZATIONS
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {SPECIALIZATIONS.map((spec) => (
              <div
                key={spec.number}
                className="rounded-3xl bg-[#0D0F14]/90 border border-white/[0.08] hover:border-[#A77CF2]/50 p-7 space-y-6 flex flex-col justify-between transition-all duration-300 group"
              >
                <div className="space-y-4">
                  <span className="font-mono text-sm font-bold text-[#A77CF2]">
                    {spec.number}
                  </span>
                  <h4 className="text-lg font-black uppercase text-white group-hover:text-[#A77CF2] transition-colors">
                    {spec.title}
                  </h4>
                </div>

                <div className="space-y-2 pt-4 border-t border-white/[0.06] text-xs font-mono text-zinc-400">
                  {spec.deliverables.map((item, dIdx) => (
                    <div key={dIdx} className="flex items-center gap-2">
                      <span className="w-1 h-1 rounded-full bg-zinc-600 group-hover:bg-[#A77CF2] transition-colors" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================== */}
        {/* 22, 23, 24, 25, 26 — POSTER SHOWCASE (EDITORIAL ASYMMETRIC LAYOUT) */}
        {/* ================================================== */}
        <div className="space-y-12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div className="space-y-2">
              <div className="flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-red-500 animate-ping" />
                <span className="font-mono text-xs text-[#A77CF2] uppercase tracking-[0.2em] font-bold">
                  04.1 — AUTHENTIC POSTER SHOWCASE
                </span>
              </div>
              <h3 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white">
                LIVE POSTER WORKS.
              </h3>
              <p className="text-sm sm:text-base text-zinc-400 max-w-xl">
                &ldquo;Real-world poster designs created for campus rock auditions, digital agency consulting, and cultural wedding celebrations.&rdquo;
              </p>
            </div>

            {onSwitchToNonTech && (
              <button
                onClick={onSwitchToNonTech}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white font-mono text-xs font-bold tracking-wider hover:from-red-500 hover:to-rose-500 shadow-lg shadow-red-950/50 transition-all cursor-pointer self-start sm:self-auto"
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>OPEN CINEMATIC SLIDESHOW ↗</span>
              </button>
            )}
          </div>

          {/* 3 AUTHENTIC POSTER CARDS */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8">
            {/* 1. BAND UNKNOWN AUDITION */}
            <div 
              onClick={onSwitchToNonTech}
              className="group relative rounded-[2rem] bg-gradient-to-br from-[#1C0A0E] via-[#100709] to-[#0A0507] border border-red-500/20 hover:border-red-500/60 p-5 flex flex-col justify-between transition-all duration-500 cursor-pointer hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-950/40"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <span className="font-mono text-xs font-bold text-red-400">EVENTS // ROCK AUDITION</span>
                <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded-full bg-white/[0.04]">KIT COIMBATORE</span>
              </div>
              <div className="relative aspect-[4/5] my-4 rounded-xl overflow-hidden bg-black/60 border border-white/[0.06]">
                <Image
                  src="/assets/posters/band-unknown-audition.jpg"
                  alt="Band Unknown Audition Poster"
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1.5 pt-2">
                <h4 className="font-black text-lg text-white uppercase group-hover:text-red-400 transition-colors">
                  BAND UNKNOWN AUDITION
                </h4>
                <p className="text-xs text-zinc-300 font-light line-clamp-2">
                  High-octane concert audition flyer with grunge typography and dynamic stage floodlights.
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-red-400 font-bold">
                  <span>RATIO: 4:5</span>
                  <span className="group-hover:translate-x-1 transition-transform">VIEW SLIDESHOW →</span>
                </div>
              </div>
            </div>

            {/* 2. LAZENO CONSULTANCY */}
            <div 
              onClick={onSwitchToNonTech}
              className="group relative rounded-[2rem] bg-gradient-to-br from-[#0B1526] via-[#080D1A] to-[#05080E] border border-blue-500/20 hover:border-blue-500/60 p-5 flex flex-col justify-between transition-all duration-500 cursor-pointer hover:-translate-y-1 hover:shadow-2xl hover:shadow-blue-950/40"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <span className="font-mono text-xs font-bold text-blue-400">MARKETING // AGENCY</span>
                <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded-full bg-white/[0.04]">LAZENO</span>
              </div>
              <div className="relative aspect-[4/5] my-4 rounded-xl overflow-hidden bg-black/60 border border-white/[0.06]">
                <Image
                  src="/assets/posters/lazeno-consultancy.png"
                  alt="Lazeno Consultancy Services Flyer"
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1.5 pt-2">
                <h4 className="font-black text-lg text-white uppercase group-hover:text-blue-400 transition-colors">
                  LAZENO CONSULTANCY
                </h4>
                <p className="text-xs text-zinc-300 font-light line-clamp-2">
                  Corporate digital transformation &amp; B2B marketing flyer highlighting agency services.
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-blue-400 font-bold">
                  <span>RATIO: 4:5</span>
                  <span className="group-hover:translate-x-1 transition-transform">VIEW SLIDESHOW →</span>
                </div>
              </div>
            </div>

            {/* 3. WEDDING INVITATION */}
            <div 
              onClick={onSwitchToNonTech}
              className="group relative rounded-[2rem] bg-gradient-to-br from-[#0A1E17] via-[#06140F] to-[#040C09] border border-emerald-500/20 hover:border-emerald-500/60 p-5 flex flex-col justify-between transition-all duration-500 cursor-pointer hover:-translate-y-1 hover:shadow-2xl hover:shadow-emerald-950/40"
            >
              <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
                <span className="font-mono text-xs font-bold text-emerald-400">CREATIVE // HERITAGE</span>
                <span className="text-[10px] font-mono text-zinc-400 px-2 py-0.5 rounded-full bg-white/[0.04]">INVITATION</span>
              </div>
              <div className="relative aspect-[4/5] my-4 rounded-xl overflow-hidden bg-black/60 border border-white/[0.06]">
                <Image
                  src="/assets/posters/wedding-invitation-peacock.jpg"
                  alt="Jawahar Weds Duraiyarasi Wedding Invitation"
                  fill
                  className="object-contain p-2 group-hover:scale-105 transition-transform duration-500"
                />
              </div>
              <div className="space-y-1.5 pt-2">
                <h4 className="font-black text-lg text-white uppercase group-hover:text-emerald-400 transition-colors">
                  JAWAHAR WEDS DURAIYARASI
                </h4>
                <p className="text-xs text-zinc-300 font-light line-clamp-2">
                  Traditional peacock artwork invitation with floral arch framing and timeless typography.
                </p>
                <div className="pt-2 flex items-center justify-between text-[11px] font-mono text-emerald-400 font-bold">
                  <span>RATIO: 4:5</span>
                  <span className="group-hover:translate-x-1 transition-transform">VIEW SLIDESHOW →</span>
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-8 sm:space-y-10">
            
            {/* POSTER 01: FULL WIDTH — BUILDATHON POSTER */}
            <div className="group relative rounded-[2.5rem] bg-gradient-to-br from-[#171226] via-[#100D1A] to-[#0A090F] border border-white/[0.08] hover:border-[#A77CF2]/60 p-8 sm:p-14 lg:p-20 min-h-[500px] sm:min-h-[580px] flex flex-col justify-between transition-all duration-700 ease-out hover:scale-[1.008] hover:shadow-[0_30px_80px_rgba(0,0,0,0.9)] overflow-hidden cursor-default">
              <div className="absolute -top-32 -right-32 w-[450px] h-[450px] bg-[#A77CF2] rounded-full blur-[130px] pointer-events-none opacity-20 group-hover:opacity-40 transition-all duration-700" />
              <div className="absolute inset-8 border border-white/[0.03] rounded-[2rem] pointer-events-none group-hover:border-white/[0.07] transition-colors" />

              <div className="relative z-10 flex items-center justify-between pb-6 border-b border-white/[0.06]">
                <div className="flex items-center gap-3 font-mono text-sm font-black text-[#A77CF2]">
                  <span>01</span>
                  <span className="text-zinc-600">/</span>
                  <span className="text-zinc-400 text-xs uppercase tracking-widest">BUILDATHON POSTER</span>
                </div>
                <div className="flex gap-2">
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                    EVENT CREATIVE
                  </span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-[#A77CF2] px-3 py-1 rounded-full bg-[#A77CF2]/10 border border-[#A77CF2]/20">
                    POSTER DESIGN
                  </span>
                </div>
              </div>

              <div className="relative z-10 my-auto py-8 sm:py-12 space-y-2">
                <h4 className="font-black uppercase tracking-tighter leading-[0.88] select-none text-5xl sm:text-7xl lg:text-8xl xl:text-9xl transition-transform duration-500 ease-out group-hover:translate-x-3">
                  <span className="block text-white">BUILD</span>
                  <span className="block text-[#A77CF2]">PUSH</span>
                  <span className="block text-white">INNOVATE</span>
                </h4>
              </div>

              <div className="relative z-10 pt-6 border-t border-white/[0.06] flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-xl">
                  Kinetic typography and architectural grid balance engineered for event impact and tech hackathon sprints.
                </p>
                <div className="flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#A77CF2]">
                  <span>VIEW COMPOSITION</span>
                  <ArrowUpRight className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </div>
              </div>
            </div>

            {/* POSTER 02 & 03: TWO COLUMN EDITORIAL SPLIT */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-10">
              
              {/* POSTER 02: AI MEETS DESIGN */}
              <div className="group relative rounded-[2.5rem] bg-gradient-to-br from-[#0C1A24] via-[#09131C] to-[#080B0F] border border-white/[0.08] hover:border-[#38BDF8]/60 p-8 sm:p-12 min-h-[460px] flex flex-col justify-between transition-all duration-700 ease-out hover:scale-[1.01] overflow-hidden cursor-default">
                <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#38BDF8] rounded-full blur-[110px] pointer-events-none opacity-20 group-hover:opacity-40 transition-all duration-700" />
                
                <div className="relative z-10 flex items-center justify-between pb-6 border-b border-white/[0.06]">
                  <span className="font-mono text-sm font-black text-[#38BDF8]">02 / CONCEPT</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                    VISUAL EXPLORATION
                  </span>
                </div>

                <div className="relative z-10 my-auto py-8 space-y-1">
                  <h4 className="font-black uppercase tracking-tighter leading-[0.88] select-none text-4xl sm:text-6xl lg:text-7xl group-hover:translate-x-2 transition-transform duration-500">
                    <span className="block text-white">AI</span>
                    <span className="block text-[#38BDF8]">MEETS</span>
                    <span className="block text-white">DESIGN</span>
                  </h4>
                </div>

                <div className="relative z-10 pt-6 border-t border-white/[0.06]">
                  <p className="text-xs text-zinc-400 font-light">
                    Translating algorithmic neural patterns into luminous generative vector art.
                  </p>
                </div>
              </div>

              {/* POSTER 03: MAKE IT USEFUL */}
              <div className="group relative rounded-[2.5rem] bg-gradient-to-br from-[#22150E] via-[#160E0A] to-[#0B0907] border border-white/[0.08] hover:border-[#FB923C]/60 p-8 sm:p-12 min-h-[460px] flex flex-col justify-between transition-all duration-700 ease-out hover:scale-[1.01] overflow-hidden cursor-default">
                <div className="absolute -top-24 -right-24 w-80 h-80 bg-[#FB923C] rounded-full blur-[110px] pointer-events-none opacity-20 group-hover:opacity-40 transition-all duration-700" />
                
                <div className="relative z-10 flex items-center justify-between pb-6 border-b border-white/[0.06]">
                  <span className="font-mono text-sm font-black text-[#FB923C]">03 / UI &amp; UX</span>
                  <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                    PERSONAL WORK
                  </span>
                </div>

                <div className="relative z-10 my-auto py-8 space-y-1">
                  <h4 className="font-black uppercase tracking-tighter leading-[0.88] select-none text-4xl sm:text-6xl lg:text-7xl group-hover:translate-x-2 transition-transform duration-500">
                    <span className="block text-white">MAKE</span>
                    <span className="block text-[#FB923C]">IT</span>
                    <span className="block text-white">USEFUL</span>
                  </h4>
                </div>

                <div className="relative z-10 pt-6 border-t border-white/[0.06]">
                  <p className="text-xs text-zinc-400 font-light">
                    Design systems and micro-interactions that distill complexity into ergonomic utility.
                  </p>
                </div>
              </div>

            </div>

            {/* POSTER 04: FULL WIDTH — IDEA -> PRODUCT */}
            <div className="group relative rounded-[2.5rem] bg-gradient-to-br from-[#0E1626] via-[#0A101C] to-[#080A0E] border border-white/[0.08] hover:border-[#60A5FA]/60 p-8 sm:p-14 lg:p-18 min-h-[460px] flex flex-col justify-between transition-all duration-700 ease-out hover:scale-[1.008] overflow-hidden cursor-default">
              <div className="absolute -top-32 -right-32 w-[420px] h-[420px] bg-[#60A5FA] rounded-full blur-[120px] pointer-events-none opacity-20 group-hover:opacity-40 transition-all duration-700" />
              
              <div className="relative z-10 flex items-center justify-between pb-6 border-b border-white/[0.06]">
                <span className="font-mono text-sm font-black text-[#60A5FA]">04 / PRODUCT NARRATIVE</span>
                <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400 px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.06]">
                  VISUAL EXPLORATION
                </span>
              </div>

              <div className="relative z-10 my-auto py-8 space-y-1">
                <h4 className="font-black uppercase tracking-tighter leading-[0.88] select-none text-5xl sm:text-7xl lg:text-8xl group-hover:translate-x-3 transition-transform duration-500">
                  <span className="block text-white">IDEA</span>
                  <span className="block text-[#60A5FA]">→</span>
                  <span className="block text-white">PRODUCT</span>
                </h4>
              </div>

              <div className="relative z-10 pt-6 border-t border-white/[0.06]">
                <p className="text-xs sm:text-sm text-zinc-300 font-light max-w-xl">
                  Structuring abstract technical blueprints into tangible product narratives and deployed architectures.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* ================================================== */}
        {/* 27 — DESIGN PROCESS: HOW I CREATE */}
        {/* ================================================== */}
        <div className="space-y-8">
          <div className="space-y-1">
            <span className="font-mono text-xs text-[#A77CF2] uppercase tracking-[0.2em] font-bold">
              04.2 — METHODOLOGY
            </span>
            <h3 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
              HOW I CREATE.
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {DESIGN_STEPS.map((step) => (
              <div
                key={step.number}
                className="p-7 rounded-3xl bg-[#0D0F14]/90 border border-white/[0.08] hover:border-[#A77CF2]/40 transition-all space-y-4"
              >
                <span className="font-mono text-xs font-bold text-[#A77CF2]">
                  {step.number}
                </span>
                <h4 className="font-black text-xl text-white uppercase">
                  {step.name}
                </h4>
                <p className="text-xs text-zinc-400 leading-relaxed font-light">
                  {step.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* ================================================== */}
        {/* 28 — CREATIVE TOOLS: TOOLS I WORK WITH */}
        {/* ================================================== */}
        <div className="space-y-6">
          <div className="space-y-1">
            <span className="font-mono text-xs text-[#A77CF2] uppercase tracking-[0.2em] font-bold">
              04.3 — CREATIVE STACK
            </span>
            <h3 className="text-3xl sm:text-4xl font-black uppercase text-white tracking-tight">
              TOOLS I WORK WITH.
            </h3>
          </div>

          <div className="flex flex-wrap gap-2.5 font-mono text-xs">
            {CREATIVE_TOOLS.map((tool) => (
              <span
                key={tool}
                className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300 hover:border-[#A77CF2]/50 hover:text-white transition-all"
              >
                {tool}
              </span>
            ))}
          </div>
        </div>

        {/* ================================================== */}
        {/* 29 — CODE + DESIGN BRIDGE */}
        {/* ================================================== */}
        <div className="rounded-[2.5rem] bg-gradient-to-b from-[#111319] to-[#0A0B0E] border border-white/[0.1] p-8 sm:p-14 lg:p-20 relative overflow-hidden">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-[#A77CF2]/[0.05] rounded-full blur-[140px] pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto text-center space-y-8">
            <h3 className="font-black uppercase tracking-tighter text-4xl sm:text-6xl lg:text-7xl text-white leading-[0.95]">
              CODE <span className="text-[#A77CF2]">+</span> DESIGN<br />
              <span className="text-zinc-500">=</span> EXPERIENCE.
            </h3>

            <p className="text-base sm:text-xl text-zinc-300 font-light max-w-2xl mx-auto leading-relaxed">
              &ldquo;I build systems with the mindset of an engineer and communicate ideas with the eye of a designer.&rdquo;
            </p>

            {/* Split Visual: Technical vs Creative Merged in Center */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 max-w-2xl mx-auto font-mono text-xs">
              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-left space-y-2">
                <span className="text-[#A77CF2] font-bold block uppercase">LEFT / TECHNICAL</span>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Architecture, algorithms, relational schemas, AI models, high reliability.
                </p>
              </div>

              <div className="p-5 rounded-2xl bg-white/[0.02] border border-white/[0.06] text-left space-y-2">
                <span className="text-[#A77CF2] font-bold block uppercase">RIGHT / CREATIVE</span>
                <p className="text-zinc-400 text-[11px] leading-relaxed">
                  Typography, spatial rhythm, design systems, emotional resonance, clarity.
                </p>
              </div>
            </div>

            {/* Direct Switch to Non-Technical Mode CTA */}
            {onSwitchToNonTech && (
              <div className="pt-8 flex flex-col items-center justify-center gap-3">
                <button
                  type="button"
                  onClick={onSwitchToNonTech}
                  className="group inline-flex items-center gap-3 px-6 sm:px-8 py-3.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white font-mono text-xs sm:text-sm font-bold tracking-wider uppercase hover:from-red-500 hover:to-rose-500 shadow-[0_0_25px_rgba(220,38,38,0.4)] transition-all cursor-pointer active:scale-95"
                >
                  <Sparkles className="w-4 h-4 text-red-200" />
                  <span>EXPLORE NON-TECHNICAL &amp; CREATIVE DIMENSION</span>
                  <MoveRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <p className="font-mono text-[11px] text-zinc-500">
                  Switch to the crimson experience covering Poster Design, UI/UX, Gaming &amp; Community
                </p>
              </div>
            )}
          </div>
        </div>

        {/* ================================================== */}
        {/* 30 & 31 — CREATIVE JOURNEY & MORE EXPERIMENTS */}
        {/* ================================================== */}
        <div className="space-y-6 pt-4 border-t border-white/[0.06]">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 font-mono text-xs">
            <span className="text-zinc-500 uppercase tracking-widest font-bold">
              MORE EXPERIMENTS:
            </span>
            <div className="flex flex-wrap gap-2 text-[11px]">
              {['POSTERS', 'UI CONCEPTS', 'TYPOGRAPHY', 'VISUAL EXPERIMENTS', 'EVENT CREATIVES'].map((tag) => (
                <span key={tag} className="px-3 py-1 rounded-full bg-white/[0.03] text-zinc-400 border border-white/[0.06]">
                  {tag}
                </span>
              ))}
            </div>
          </div>

          <div className="text-center text-xs font-mono text-zinc-500 tracking-wider">
            Creative designs are conceptual visual compositions exploring Swiss typography, design systems, and generative aesthetics.
          </div>
        </div>

      </div>
    </section>
  );
};
