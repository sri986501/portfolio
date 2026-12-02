'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Users2, 
  GitPullRequest, 
  MessageSquareCode, 
  CheckCircle2, 
  Workflow, 
  Code2, 
  Cpu, 
  ChevronDown,
  Layers,
  Sparkles,
  GitBranch
} from 'lucide-react';

interface CollaborativeProject {
  id: string;
  name: string;
  nodeLabel: string;
  phase: string;
  role: string;
  environment: string;
  shortContribution: string;
  fullContribution: string;
  teammateCoordination: string;
  outcome: string;
  tags: string[];
}

const COLLABORATIVE_PROJECTS: CollaborativeProject[] = [
  {
    id: 'skillverse-collab',
    name: 'SkillVerse AI',
    nodeLabel: 'API CONTRACTS & SCHEMA',
    phase: 'Phase 01',
    role: 'Full Stack & Database Architect',
    environment: 'Agile Team Sprint // Next.js, TypeScript, Prisma, PostgreSQL',
    shortContribution: 'Architected relational Prisma schemas and modular REST endpoints with strict contracts.',
    fullContribution: 'Spearheaded the relational database schema, user authentication contracts, and modular REST API routes. Handled progress tracking backend queries and gamification points logic.',
    teammateCoordination: 'Defined strict TypeScript interfaces so frontend contributors could develop UI views in parallel without merge conflicts.',
    outcome: 'Shipped v1.0 architecture with zero blocking dependencies between client and server layers.',
    tags: ['Next.js 14', 'TypeScript', 'Prisma Schema', 'API Contracts']
  },
  {
    id: 'hacksphere-collab',
    name: 'Hacksphere 2.0',
    nodeLabel: 'SPRINT COORDINATION',
    phase: 'Phase 02',
    role: 'Technical Team Lead & Full Stack',
    environment: '24-Hour Intensive Hackathon // Fast-paced team arena',
    shortContribution: 'Decomposed 24h sprint into 3 decoupled deliverables with real-time state handlers.',
    fullContribution: 'Decomposed the problem statement into three decoupled sprint deliverables, built real-time state handlers, and connected machine learning inference endpoints with UI components.',
    teammateCoordination: 'Held 2-hour checkpoint syncs, resolved Git merge disputes, and conducted live smoke tests before final submission.',
    outcome: 'Shipped working AI-integrated full-stack prototype under 24 hours; recognized for architecture clarity.',
    tags: ['24h Sprint', 'Task Allocation', 'Git Hygiene', 'Zero Downtime']
  },
  {
    id: 'resume-screening-collab',
    name: 'AI Resume Screener',
    nodeLabel: 'PAIR DEBUGGING & ML',
    phase: 'Phase 03',
    role: 'NLP & ML Backend Developer',
    environment: 'Academic Team Project // Python, Scikit-Learn, Streamlit',
    shortContribution: 'Engineered TF-IDF preprocessing and cosine similarity ranking matrix with peer pairing.',
    fullContribution: 'Engineered the statistical text preprocessing pipeline, TF-IDF vectorizer, and cosine similarity ranking matrix to evaluate candidate resumes against job role requirements.',
    teammateCoordination: 'Paired with teammates on dataset normalization, edge-case testing for unstructured PDFs, and precision benchmarking.',
    outcome: 'Delivered accurate triage tool reducing manual resume review time for trial job descriptions.',
    tags: ['NLP Pipeline', 'TF-IDF', 'Cosine Similarity', 'Code Pairing']
  },
  {
    id: 'plutus-collab',
    name: 'PLUTUS’25 Analytics',
    nodeLabel: 'TECHNICAL DEFENSE',
    phase: 'Phase 04',
    role: 'Core ML & Analytics Contributor',
    environment: 'Collegiate Technical Challenge // Data Analytics & Modeling',
    shortContribution: 'Constructed feature selection validation and rehearsed live technical defense.',
    fullContribution: 'Constructed feature selection pipelines and mathematical validation routines for mineral analytics datasets, defending the model architecture before a jury panel.',
    teammateCoordination: 'Partnered on slide deck technical breakdowns, query performance profiling, and live demo rehearsals.',
    outcome: 'Defended model architecture before evaluators with zero runtime latency failures.',
    tags: ['Data Modeling', 'Live Defense', 'Performance Profiling', 'Team Synergy']
  }
];

export const TechnicalCollaborationSection: React.FC = () => {
  const [activeProjectId, setActiveProjectId] = useState<string>('skillverse-collab');
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const easeCurve = [0.22, 1, 0.36, 1] as const;

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  const coreRituals = [
    { title: 'API Contracts', desc: 'Type definitions agreed before code implementation to unlock parallel dev.' },
    { title: 'Peer Review', desc: 'Knowledge sharing and security checks across all incoming PR branches.' },
    { title: 'Pair Debugging', desc: 'Targeted live pairing on algorithmic bottlenecks and state race conditions.' },
    { title: 'Async RFCs', desc: 'Clear written technical specs and runbooks reducing unnecessary meetings.' }
  ];

  return (
    <section 
      id="collaboration" 
      aria-label="Engineering Collaboration and Synergy"
      className="py-16 sm:py-20 lg:py-24 bg-[#090A0C] text-white relative overflow-hidden border-t border-white/[0.08]"
    >
      {/* Background Radial Violet Glow */}
      <div 
        className="absolute top-1/3 -right-20 w-[500px] h-[500px] bg-violet-600/[0.04] rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10 sm:space-y-12 relative z-10">
        
        {/* Section Header: Compact & Strong */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A77CF2] animate-pulse" />
            <span className="font-mono text-[11px] text-[#A77CF2] uppercase tracking-[0.25em] font-semibold">
              ENGINEERING SYNERGY
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Engineering Collaboration <span className="text-[#A77CF2]">&amp;</span> Synergy
          </h2>
          {/* Strict 1-sentence intro (<=15 words) */}
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Cross-functional engineering through structured API contracts, peer reviews, and shared technical ownership.
          </p>
        </div>

        {/* Visual Engineering Network: Interactive Connected Nodes Bar */}
        <div className="space-y-4">
          <div className="flex items-center justify-between text-xs font-mono text-zinc-400">
            <span className="flex items-center gap-2 uppercase tracking-wider text-[#A77CF2] font-semibold">
              <Workflow className="w-3.5 h-3.5" />
              <span>COLLABORATION PIPELINE &amp; NETWORK NODES</span>
            </span>
            <span className="hidden sm:inline text-zinc-500">
              Select node to focus card
            </span>
          </div>

          {/* Connected Network Line Container */}
          <div className="relative p-2 sm:p-3 rounded-2xl bg-[#111317] border border-white/[0.08]">
            {/* SVG Connecting Draw-in Line (Desktop/Tablet) */}
            <div className="absolute top-1/2 left-6 right-6 -translate-y-1/2 hidden md:block pointer-events-none z-0" aria-hidden="true">
              <svg className="w-full h-2" preserveAspectRatio="none">
                <line 
                  x1="0%" 
                  y1="50%" 
                  x2="100%" 
                  y2="50%" 
                  stroke="rgba(255,255,255,0.08)" 
                  strokeWidth="2" 
                />
                <motion.line 
                  x1="0%" 
                  y1="50%" 
                  x2="100%" 
                  y2="50%" 
                  stroke="#A77CF2" 
                  strokeWidth="2"
                  strokeDasharray="4 6"
                  initial={shouldReduceMotion ? { strokeDashoffset: 0 } : { strokeDashoffset: 50 }}
                  animate={{ strokeDashoffset: [50, 0] }}
                  transition={{ duration: 4, repeat: Infinity, ease: 'linear' }}
                  opacity={0.4}
                />
              </svg>
            </div>

            {/* 4 Interactive Node Buttons */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 relative z-10">
              {COLLABORATIVE_PROJECTS.map((proj) => {
                const isActive = activeProjectId === proj.id;
                return (
                  <button
                    key={proj.id}
                    type="button"
                    onClick={() => setActiveProjectId(proj.id)}
                    className={`p-3 rounded-xl text-left transition-all duration-300 relative focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A77CF2] ${
                      isActive 
                        ? 'bg-[#181B24] border border-[#A77CF2]/60 shadow-[0_0_16px_-4px_rgba(167,124,242,0.3)]' 
                        : 'bg-white/[0.02] border border-white/[0.05] hover:border-white/20 hover:bg-white/[0.04]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1 mb-1">
                      <span className="font-mono text-[10px] text-[#A77CF2] font-semibold">
                        {proj.phase}
                      </span>
                      <span className={`w-2 h-2 rounded-full transition-colors ${
                        isActive ? 'bg-[#A77CF2] shadow-[0_0_8px_#A77CF2]' : 'bg-zinc-600'
                      }`} />
                    </div>
                    <div className="font-mono text-[11px] font-bold text-white truncate">
                      {proj.name}
                    </div>
                    <div className="font-mono text-[9px] text-zinc-400 uppercase tracking-tight truncate">
                      {proj.nodeLabel}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Compact Contribution Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {COLLABORATIVE_PROJECTS.map((project, idx) => {
            const isActive = activeProjectId === project.id;
            const isExpanded = expandedId === project.id;

            return (
              <motion.article
                key={project.id}
                initial={shouldReduceMotion ? { opacity: 1, x: 0 } : { opacity: 0, x: idx % 2 === 0 ? -15 : 15 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.08, ease: easeCurve }}
                onMouseEnter={() => setActiveProjectId(project.id)}
                className={`rounded-2xl bg-[#111318]/90 border transition-all duration-300 flex flex-col justify-between overflow-hidden ${
                  isActive 
                    ? 'border-[#A77CF2]/60 shadow-[0_0_24px_-6px_rgba(167,124,242,0.25)] bg-[#141722]' 
                    : 'border-white/[0.08] hover:border-[#A77CF2]/40 hover:bg-[#13161F]'
                }`}
              >
                {/* Top Subtle Edge Highlight */}
                <div 
                  className={`h-[1px] w-full transition-colors duration-300 ${
                    isActive ? 'bg-[#A77CF2]/60' : 'bg-transparent'
                  }`} 
                  aria-hidden="true"
                />

                <div className="p-5 sm:p-6 space-y-3.5 flex-1 flex flex-col justify-between">
                  {/* Card Header */}
                  <div className="space-y-1">
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[10px] uppercase text-[#A77CF2] tracking-wider font-semibold">
                        {project.role}
                      </span>
                      <span className="font-mono text-[10px] text-zinc-500">
                        {project.phase}
                      </span>
                    </div>
                    <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white">
                      {project.name}
                    </h3>
                    <p className="font-mono text-[11px] text-zinc-400">
                      {project.environment}
                    </p>
                  </div>

                  {/* Scannable Contributions */}
                  <div className="space-y-2 pt-1 text-xs">
                    <div>
                      <span className="font-mono text-[10px] uppercase text-zinc-400 font-semibold block">
                        Direct Contribution:
                      </span>
                      <p className="text-zinc-300 font-light leading-relaxed">
                        {project.shortContribution}
                      </p>
                    </div>

                    <div>
                      <span className="font-mono text-[10px] uppercase text-zinc-400 font-semibold block">
                        Teammate Coordination:
                      </span>
                      <p className="text-zinc-300 font-light leading-relaxed">
                        {project.teammateCoordination}
                      </p>
                    </div>
                  </div>

                  {/* Optional Deep Dive Context */}
                  {isExpanded && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      transition={{ duration: 0.3, ease: easeCurve }}
                      className="pt-2 border-t border-white/[0.08] space-y-2 text-xs"
                    >
                      <span className="font-mono text-[10px] text-zinc-400 uppercase tracking-wider font-semibold block">
                        Detailed Engineering Scope:
                      </span>
                      <p className="text-zinc-300 font-light leading-relaxed">
                        {project.fullContribution}
                      </p>
                    </motion.div>
                  )}
                </div>

                {/* Card Bottom: Outcome & Tags */}
                <div className="px-5 py-3 sm:px-6 bg-white/[0.015] border-t border-white/[0.06] space-y-2.5">
                  <div className="flex items-start gap-2 text-xs">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#A77CF2] shrink-0 mt-0.5" />
                    <span className="text-zinc-200 font-medium leading-tight">
                      Outcome: {project.outcome}
                    </span>
                  </div>

                  <div className="flex items-center justify-between pt-1 gap-2">
                    <div className="flex flex-wrap gap-1">
                      {project.tags.slice(0, 3).map((tag) => (
                        <span 
                          key={tag}
                          className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/[0.03] text-zinc-400 border border-white/5"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>

                    <button
                      onClick={() => toggleExpand(project.id)}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} scope for ${project.name}`}
                      className="flex items-center gap-1 font-mono text-[10px] text-[#A77CF2] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A77CF2] rounded px-1.5 py-0.5 shrink-0"
                    >
                      <span>{isExpanded ? 'LESS' : 'SCOPE'}</span>
                      <ChevronDown 
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                      />
                    </button>
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>

        {/* Compact Engineering Synergy Pillars (4 Compact Chips) */}
        <div className="p-4 sm:p-5 rounded-2xl bg-[#111317] border border-white/[0.06]">
          <div className="text-[11px] font-mono uppercase tracking-widest text-[#A77CF2] font-semibold mb-3 flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5" />
            <span>CORE COLLABORATION RITUALS</span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {coreRituals.map((r) => (
              <div key={r.title} className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.04] space-y-1">
                <div className="text-xs font-mono font-bold text-white uppercase flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A77CF2]" />
                  <span>{r.title}</span>
                </div>
                <p className="text-[11px] text-zinc-400 font-light leading-relaxed">
                  {r.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
