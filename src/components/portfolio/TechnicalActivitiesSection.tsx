'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Trophy, 
  Calendar, 
  Terminal, 
  Cpu, 
  Boxes, 
  Sparkles, 
  ChevronDown, 
  CheckCircle2, 
  Layers,
  ArrowUpRight
} from 'lucide-react';

interface HackathonEvent {
  id: string;
  title: string;
  badge: string;
  category: string;
  year: string;
  role: string;
  oneLineContribution: string;
  fullFocus: string;
  takeaway: string;
}

const VERIFIED_EVENTS: HackathonEvent[] = [
  {
    id: 'hacksphere',
    title: 'Hacksphere 2.0',
    badge: 'NATIONAL HACKATHON',
    category: 'Full-Stack & AI',
    year: '2025',
    role: 'Team Lead / Developer',
    oneLineContribution: 'Engineered a 24-hour full-stack AI prototype with real-time state handlers.',
    fullFocus: 'Built full-stack AI-integrated application under rapid 24-hour sprint constraints, managing database architecture, API endpoints, and real-time state.',
    takeaway: 'Rapid prototyping, sprint architecture & team coordination under tight deadlines.'
  },
  {
    id: 'plutus',
    title: 'PLUTUS’25',
    badge: 'PROJECT DISPLAY',
    category: 'FinTech & Software',
    year: '2025',
    role: 'Core Developer',
    oneLineContribution: 'Constructed real-time analytics web dashboard and defended architecture before jury.',
    fullFocus: 'Presented real-time analytics and web development prototype solving automated data flow and tracking challenges before peer and faculty evaluators.',
    takeaway: 'Live technical defense, prototype stability, and real-time query optimization.'
  },
  {
    id: 'ghci',
    title: 'GHCI’25',
    badge: 'INNOVATION HACKATHON',
    category: 'AI / Data Science',
    year: '2025',
    role: 'Backend & ML Contributor',
    oneLineContribution: 'Architected ML inference pipelines and semantic matching routines.',
    fullFocus: 'Architected machine learning inference pipelines and semantic matching models addressing complex user dataset categorizations.',
    takeaway: 'Integrating ML heuristics directly into production Next.js/Python microservices.'
  },
  {
    id: 'amd-slingshot',
    title: 'AMD Slingshot',
    badge: 'TECH CONTEST',
    category: 'Hardware & Compute',
    year: '2025',
    role: 'Software Developer',
    oneLineContribution: 'Optimized memory efficiency and compute-focused algorithmic routines.',
    fullFocus: 'Engineered compute-efficient algorithmic routines maximizing resource utilization across localized hardware setups.',
    takeaway: 'Performance profiling, memory efficiency, and low-latency algorithmic patterns.'
  },
  {
    id: 'buildathon',
    title: 'BUILDATHON',
    badge: 'RAPID PROTOTYPING',
    category: 'Product Engineering',
    year: '2025',
    role: 'Full Stack Engineer',
    oneLineContribution: 'Shipped production-ready relational web app with Supabase in under 36 hours.',
    fullFocus: 'Conceived and delivered production-ready web application incorporating Supabase auth, relational schemas, and responsive UI in under 36 hours.',
    takeaway: 'End-to-end delivery speed, zero-compromise UX, and clean git branch hygiene.'
  },
  {
    id: 'sprintathon',
    title: 'Sprintathon',
    badge: 'AGILE SPRINT',
    category: 'Collaborative Dev',
    year: '2025',
    role: 'Frontend / Full Stack',
    oneLineContribution: 'Developed modular state stores and accessible UI views during fast-paced sprints.',
    fullFocus: 'Participated in intense sprint cycles implementing complex interactive views, state management stores, and accessible user flows.',
    takeaway: 'Agile team syncs, modular component isolation, and rapid feedback integration.'
  },
  {
    id: 'tech-events',
    title: 'Symposiums & Technical Events',
    badge: 'KNOWLEDGE SHARING',
    category: 'Paper & Code Defense',
    year: '2024–2026',
    role: 'Presenter & Contributor',
    oneLineContribution: 'Defended algorithmic models and technical research across regional collegiate tiers.',
    fullFocus: 'Active participation in collegiate technical symposiums, algorithm challenges, and technical paper evaluations at regional academic tiers.',
    takeaway: 'Technical communication, presenting complex architectures, and technical peer exchange.'
  }
];

export const TechnicalActivitiesSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const easeCurve = [0.22, 1, 0.36, 1] as const;

  return (
    <section 
      id="activities" 
      aria-label="Hackathons and Technical Activities"
      className="py-16 sm:py-20 lg:py-24 bg-[#0B0C0F] text-white relative overflow-hidden border-t border-white/[0.08]"
    >
      {/* Cinematic Violet Ambient Lighting */}
      <div 
        className="absolute top-1/4 -left-20 w-[500px] h-[500px] bg-violet-600/[0.05] rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true"
      />
      <div 
        className="absolute bottom-10 right-0 w-[420px] h-[420px] bg-violet-500/[0.03] rounded-full blur-[120px] pointer-events-none" 
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10 sm:space-y-12 relative z-10">
        
        {/* Section Header: Compact & Strong */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A77CF2] animate-pulse" />
            <span className="font-mono text-[11px] text-[#A77CF2] uppercase tracking-[0.25em] font-semibold">
              07 — VERIFIED PARTICIPATION
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Hackathons <span className="text-[#A77CF2]">&amp;</span> Technical Activities
          </h2>
          {/* Strict 1-sentence intro (<=15 words) */}
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Hands-on prototyping and competitive problem solving under real-world sprint constraints.
          </p>
        </div>

        {/* Compact Editorial Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {VERIFIED_EVENTS.map((ev, idx) => {
            const isExpanded = expandedId === ev.id;
            return (
              <motion.article
                key={ev.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.06, ease: easeCurve }}
                className={`group relative rounded-2xl bg-[#111318]/90 border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  isExpanded 
                    ? 'border-[#A77CF2]/60 shadow-[0_0_25px_-5px_rgba(167,124,242,0.25)] bg-[#141720]' 
                    : 'border-white/[0.08] hover:border-[#A77CF2]/40 hover:shadow-[0_0_20px_-6px_rgba(167,124,242,0.2)] hover:bg-[#13161F]'
                }`}
              >
                {/* Subtle top edge glow on hover */}
                <div 
                  className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#A77CF2]/0 group-hover:via-[#A77CF2]/60 to-transparent transition-all duration-500" 
                  aria-hidden="true"
                />

                <div className="p-5 sm:p-6 space-y-3.5 flex-1 flex flex-col justify-between">
                  {/* Metadata Row */}
                  <div className="flex items-center justify-between gap-2">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-violet-500/10 text-violet-300 border border-violet-500/25 font-semibold">
                      {ev.badge}
                    </span>
                    <span className="font-mono text-[11px] text-zinc-500">
                      {ev.year}
                    </span>
                  </div>

                  {/* Title & Category */}
                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-400 block">
                      {ev.category}
                    </span>
                    <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white group-hover:text-[#A77CF2] transition-colors duration-200">
                      {ev.title}
                    </h3>
                  </div>

                  {/* One-line Contribution (Scannable) */}
                  <p className="text-xs text-zinc-300 font-light leading-relaxed">
                    {ev.oneLineContribution}
                  </p>

                  {/* Expandable Details Drawer */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: easeCurve }}
                      className="pt-3 border-t border-white/[0.08] space-y-3 text-xs"
                    >
                      <div className="space-y-1">
                        <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider font-semibold block">
                          Scope &amp; Technical Focus:
                        </span>
                        <p className="text-zinc-300 font-light leading-relaxed">
                          {ev.fullFocus}
                        </p>
                      </div>

                      <div className="p-2.5 rounded-xl bg-violet-950/25 border border-violet-500/20 space-y-0.5">
                        <span className="font-mono text-[10px] text-[#A77CF2] uppercase tracking-wider font-bold block">
                          Key Takeaway:
                        </span>
                        <p className="text-[11px] text-zinc-300 font-light leading-relaxed">
                          {ev.takeaway}
                        </p>
                      </div>
                    </motion.div>
                  )}
                </div>

                {/* Footer Bar: Role & Expand Toggle */}
                <div className="px-5 py-3 sm:px-6 bg-white/[0.015] border-t border-white/[0.06] flex items-center justify-between text-xs">
                  <div className="flex items-center gap-1.5 font-mono text-[11px]">
                    <span className="text-zinc-500">ROLE:</span>
                    <span className="text-zinc-200 font-semibold">{ev.role}</span>
                  </div>

                  <button
                    onClick={() => toggleExpand(ev.id)}
                    type="button"
                    aria-expanded={isExpanded}
                    aria-label={`${isExpanded ? 'Collapse' : 'Expand'} details for ${ev.title}`}
                    className="flex items-center gap-1 font-mono text-[10px] text-[#A77CF2] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A77CF2] rounded px-1.5 py-0.5"
                  >
                    <span>{isExpanded ? 'LESS' : 'DETAILS'}</span>
                    <ChevronDown 
                      className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                    />
                  </button>
                </div>
              </motion.article>
            );
          })}
        </div>

      </div>
    </section>
  );
};

