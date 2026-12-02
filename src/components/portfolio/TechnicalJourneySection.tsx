'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  GraduationCap, 
  Code2, 
  Brain, 
  Briefcase, 
  Trophy, 
  Rocket, 
  Terminal, 
  CheckCircle2, 
  ArrowRight, 
  Calendar,
  Layers,
  Sparkles,
  GitBranch
} from 'lucide-react';

interface JourneyStageItem {
  id: string;
  stageBadge: string;
  stageName: string;
  timeframe: string;
  milestones: {
    title: string;
    category: string;
    dateOrPeriod: string;
    whatIDid: string;
    whatILearned: string;
    howItInfluencedNext: string;
    tags: string[];
    icon: React.ComponentType<{ className?: string }>;
  }[];
}

const TECHNICAL_STAGES: JourneyStageItem[] = [
  {
    id: 'stage-foundations',
    stageBadge: 'STAGE 01',
    stageName: 'Foundations & Algorithmic Rigor',
    timeframe: 'August 2024 — Early 2025',
    milestones: [
      {
        title: 'B.Tech AI & Data Science Academic Induction',
        category: 'ACADEMIC FOUNDATION',
        dateOrPeriod: 'August 2024',
        whatIDid: 'Commenced B.Tech Artificial Intelligence and Data Science at Kalaignar Karunanidhi Institute of Technology (KIT), Coimbatore. Focused on foundational discrete mathematics, memory architecture, and low-level programming.',
        whatILearned: 'Grasped how computational complexity, memory pointers, and algorithmic trade-offs determine real-world system scalability.',
        howItInfluencedNext: 'Built an appetite for competitive problem-solving and structured algorithmic benchmarks on online platforms.',
        tags: ['C++', 'Python', 'Asymptotic Complexity', '8.43 CGPA Foundation'],
        icon: GraduationCap
      },
      {
        title: 'Algorithmic Problem Solving Initiation',
        category: 'COMPETITIVE CODING',
        dateOrPeriod: 'Late 2024',
        whatIDid: 'Began solving daily challenges across LeetCode and CodeChef, tackling arrays, strings, recursion, hash maps, and two-pointer techniques.',
        whatILearned: 'Learned to avoid brute-force approaches early, profiling space and time boundaries before typing a single line of code.',
        howItInfluencedNext: 'Established a 65+ day streak and set the milestone to surpass 500+ LeetCode problems and enter collegiate top ranks.',
        tags: ['LeetCode', 'CodeChef', 'Data Structures', 'Daily Coding Routine'],
        icon: Code2
      }
    ]
  },
  {
    id: 'stage-building',
    stageBadge: 'STAGE 02',
    stageName: 'Building & Full-Stack Expansion',
    timeframe: 'Early 2025 — Mid 2025',
    milestones: [
      {
        title: 'Full-Stack Architecture & Modern Web Engineering',
        category: 'WEB SYSTEMS',
        dateOrPeriod: 'Early 2025',
        whatIDid: 'Expanded beyond algorithmic scripts into full-stack web applications using Next.js, TypeScript, Django, REST APIs, and relational databases (PostgreSQL, MySQL).',
        whatILearned: 'Mastered component lifecycle states, server-side vs client-side rendering boundaries, and normalized relational database schemas.',
        howItInfluencedNext: 'Enabled me to build end-to-end architectures rather than isolated backend scripts.',
        tags: ['Next.js', 'TypeScript', 'PostgreSQL', 'Prisma', 'REST APIs'],
        icon: Terminal
      },
      {
        title: 'Full Stack Python Developer Internship',
        category: 'INDUSTRY EXPERIENCE',
        dateOrPeriod: 'June 2025 — September 2025',
        whatIDid: 'Worked as an engineering intern in Coimbatore, developing production-oriented backend APIs, automated data services, and relational query optimization routines.',
        whatILearned: 'Gained hands-on experience in real-world Git collaborative branching, API contract agreements, environment management, and production debugging.',
        howItInfluencedNext: 'Reinforced the importance of robust error boundaries and clean architecture when multiple developers build concurrently.',
        tags: ['Python', 'Django', 'Flask', 'MySQL', 'Git Workflows', 'API Integration'],
        icon: Briefcase
      }
    ]
  },
  {
    id: 'stage-applied-ai',
    stageBadge: 'STAGE 03',
    stageName: 'Applied AI & Competitive Milestones',
    timeframe: 'Late 2025 — Early 2026',
    milestones: [
      {
        title: 'Competitive Benchmark: 500+ LeetCode & 1400+ Rating',
        category: 'COMPETITIVE MILESTONE',
        dateOrPeriod: 'Continuous (2025–2026)',
        whatIDid: 'Surpassed 500+ LeetCode problems, 1000+ multi-platform solutions, 80+ global rated contests, and achieved a 3★ (1400+ rating) on CodeChef, placing in the Top 15 in college.',
        whatILearned: 'Understood advanced graph traversal (BFS/DFS), dynamic programming memoization, binary search on answer spaces, and tree algorithms under tight contest clocks.',
        howItInfluencedNext: 'Gave me confidence to lead algorithmic sprints and mentor peers as an ICPC Ambassador.',
        tags: ['500+ LeetCode', '80+ Contests', '1400+ Rating', 'Top 15 College Standing'],
        icon: Trophy
      },
      {
        title: 'AI Resume Screening & Natural Language Processing',
        category: 'APPLIED AI / NLP',
        dateOrPeriod: 'Late 2025',
        whatIDid: 'Architected an automated resume parsing system using TF-IDF feature extraction and cosine similarity ranking to match candidates with job requirement matrices.',
        whatILearned: 'Learned how statistical NLP heuristics can solve practical information retrieval tasks without unnecessary compute overhead.',
        howItInfluencedNext: 'Deepened my commitment to building pragmatic AI systems that solve high-friction user problems.',
        tags: ['Python', 'NLP', 'TF-IDF', 'Cosine Similarity', 'Scikit-Learn'],
        icon: Brain
      },
      {
        title: 'National Hackathons & Technical Sprints',
        category: 'HACKATHONS',
        dateOrPeriod: '2025 — 2026',
        whatIDid: 'Participated across Hacksphere 2.0 (AI), PLUTUS’25 Mineral Forecasting, GHCI’25 AI Hackathon, AMD Slingshot, and BUILDATHON, shipping functional prototypes under 24–36 hour constraints.',
        whatILearned: 'Learned rapid triage of technical debt, coordinating decoupled sprint branches, and presenting live architecture defenses to industry judges.',
        howItInfluencedNext: 'Demonstrated that I thrive in high-pressure, collaborative technical sprints.',
        tags: ['Hacksphere 2.0', 'PLUTUS\'25', 'GHCI\'25', 'BUILDATHON', 'AMD Slingshot'],
        icon: Trophy
      }
    ]
  },
  {
    id: 'stage-next-chapter',
    stageBadge: 'STAGE 04',
    stageName: 'Venture, Leadership & Future Goals',
    timeframe: '2026 — Present & Beyond',
    milestones: [
      {
        title: 'SkillVerse AI — Building an Adaptive Learning OS',
        category: 'STARTUP DEVELOPMENT',
        dateOrPeriod: '2026 — Present (Active Development)',
        whatIDid: 'Conceived and actively architecting SkillVerse AI: a personalized and gamified learning platform built with Next.js 14, TypeScript, and Prisma to bridge academic learning with real software engineering competencies.',
        whatILearned: 'Balancing modular database schemas, streak progression logic, and adaptive curriculum pipelines under a unified product vision.',
        howItInfluencedNext: 'Serves as my primary technical laboratory for scalable full-stack development and real-time AI integration.',
        tags: ['SkillVerse AI', 'Next.js 14', 'TypeScript', 'Prisma', 'Learning OS'],
        icon: Rocket
      },
      {
        title: 'ICPC Student Ambassador & Technical Community Impact',
        category: 'LEADERSHIP & OUTREACH',
        dateOrPeriod: '2024 — Present',
        whatIDid: 'Serving as the official ICPC Student Ambassador at KIT Coimbatore, organizing algorithmic problem-solving sessions and promoting global competitive programming benchmarks.',
        whatILearned: 'Effective technical communication requires translating complex algorithmic concepts into accessible, actionable guidance for junior peers.',
        howItInfluencedNext: 'Reinforced my desire to combine high-level technical engineering with empathetic leadership and teamwork.',
        tags: ['ICPC Ambassador', 'Peer Mentoring', 'Contest Evangelism', 'Community Outreach'],
        icon: GraduationCap
      },
      {
        title: 'Future Horizon: Full Stack AI Engineer',
        category: 'CAREER VISION',
        dateOrPeriod: 'Next Chapter (2026–2028)',
        whatIDid: 'Expanding expertise into real-time AI voice assistants, distributed cloud microservices, and post-quantum cryptographic security (ANRF sponsored workshop).',
        whatILearned: 'Continuous curiosity across both cutting-edge AI research and rock-solid system architecture is the true differentiator.',
        howItInfluencedNext: 'Directly driving my goal to build high-scale, resilient AI-driven software products in the global tech ecosystem.',
        tags: ['Full Stack AI', 'Distributed Systems', 'Voice AI Mentoring', 'Production Scale'],
        icon: Sparkles
      }
    ]
  }
];

export const TechnicalJourneySection: React.FC = () => {
  const [activeStageId, setActiveStageId] = useState<string>('stage-foundations');

  return (
    <section 
      id="journey" 
      aria-label="My Technical Journey and Milestones"
      className="py-24 sm:py-32 lg:py-36 bg-[#090A0C] text-white relative overflow-hidden border-t border-white/[0.08]"
    >
      {/* Background Radial Violet Glow */}
      <div className="absolute top-1/4 right-10 w-[600px] h-[600px] bg-violet-600/[0.05] rounded-full blur-[190px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 relative z-10">
        
        {/* Section Header */}
        <div className="space-y-4 max-w-3xl">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#A77CF2] animate-pulse" />
            <span className="font-mono text-xs text-[#A77CF2] uppercase tracking-[0.25em] font-bold">
              AUTHENTIC CHRONICLE
            </span>
          </div>
          <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.92]">
            My Technical <span className="text-[#A77CF2]">Journey</span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
            From algorithmic foundations at Kalaignar Karunanidhi Institute of Technology to competitive milestones, full-stack internships, hackathons, and building SkillVerse AI.
          </p>
        </div>

        {/* Stage Navigation Pills */}
        <div className="flex items-center gap-2 sm:gap-3 overflow-x-auto scrollbar-none py-2 border-b border-white/[0.06]">
          {TECHNICAL_STAGES.map((stage) => {
            const isSelected = activeStageId === stage.id;
            return (
              <button
                key={stage.id}
                onClick={() => setActiveStageId(stage.id)}
                className={`px-4 sm:px-5 py-2.5 rounded-full font-mono text-xs uppercase tracking-wider transition-all duration-300 shrink-0 flex items-center gap-2 cursor-pointer ${
                  isSelected
                    ? 'bg-[#A77CF2] text-black font-black shadow-[0_0_20px_rgba(167,124,242,0.4)]'
                    : 'bg-[#101216] text-zinc-400 hover:text-white border border-white/[0.08] hover:border-violet-500/30'
                }`}
              >
                <span>{stage.stageBadge}</span>
                <span className="hidden sm:inline">•</span>
                <span className="hidden sm:inline">{stage.stageName.split('&')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Stages Timeline Stream */}
        <div className="space-y-16">
          {TECHNICAL_STAGES.map((stage) => {
            const isSelected = activeStageId === stage.id;

            return (
              <div 
                key={stage.id}
                id={stage.id}
                className={`space-y-8 transition-opacity duration-500 ${
                  isSelected ? 'opacity-100' : 'opacity-80'
                }`}
              >
                {/* Stage Header Indicator */}
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-5 rounded-2xl bg-[#101216] border border-white/[0.08]">
                  <div className="flex items-center gap-3">
                    <span className="px-3 py-1 rounded-full bg-violet-500/20 text-[#A77CF2] font-mono text-xs font-bold">
                      {stage.stageBadge}
                    </span>
                    <h3 className="text-xl sm:text-2xl font-black uppercase text-white tracking-tight">
                      {stage.stageName}
                    </h3>
                  </div>
                  <div className="font-mono text-xs text-zinc-400 flex items-center gap-2">
                    <Calendar className="w-3.5 h-3.5 text-[#A77CF2]" />
                    <span>{stage.timeframe}</span>
                  </div>
                </div>

                {/* Milestones Cards within Stage */}
                <div className="grid grid-cols-1 gap-6 pl-0 sm:pl-6 border-l-0 sm:border-l-2 sm:border-violet-500/25 sm:space-y-2">
                  {stage.milestones.map((milestone, mIdx) => {
                    const IconComponent = milestone.icon;

                    return (
                      <div 
                        key={mIdx}
                        className="relative p-6 sm:p-8 rounded-3xl bg-[#0D0E12] border border-white/[0.06] hover:border-violet-500/30 transition-all duration-300 space-y-6 shadow-lg group"
                      >
                        {/* Timeline Node Icon (Desktop) */}
                        <div className="hidden sm:flex absolute -left-[35px] top-8 w-5 h-5 rounded-full bg-[#090A0C] border-2 border-[#A77CF2] items-center justify-center group-hover:scale-125 transition-transform">
                          <div className="w-1.5 h-1.5 rounded-full bg-[#A77CF2]" />
                        </div>

                        {/* Milestone Top Row */}
                        <div className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-3 border-b border-white/[0.06] pb-4">
                          <div className="space-y-1">
                            <span className="font-mono text-[10px] uppercase tracking-widest text-[#A77CF2] font-bold">
                              {milestone.category}
                            </span>
                            <h4 className="text-xl sm:text-2xl font-bold uppercase text-white tracking-tight">
                              {milestone.title}
                            </h4>
                          </div>

                          <span className="font-mono text-xs text-zinc-400 bg-white/[0.03] px-3 py-1 rounded-full border border-white/5 self-start">
                            {milestone.dateOrPeriod}
                          </span>
                        </div>

                        {/* Three Structured Pillars: What I Did, What I Learned, How It Influenced */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                          
                          {/* 1. What I Did */}
                          <div className="p-4 rounded-2xl bg-white/[0.015] border border-white/[0.04] space-y-2">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-violet-400 font-bold flex items-center gap-1.5">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#A77CF2]" />
                              <span>WHAT I DID</span>
                            </div>
                            <p className="text-xs text-zinc-300 font-light leading-relaxed">
                              {milestone.whatIDid}
                            </p>
                          </div>

                          {/* 2. What I Learned */}
                          <div className="p-4 rounded-2xl bg-white/[0.015] border border-white/[0.04] space-y-2">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-violet-400 font-bold flex items-center gap-1.5">
                              <Brain className="w-3.5 h-3.5 text-[#A77CF2]" />
                              <span>WHAT I LEARNED</span>
                            </div>
                            <p className="text-xs text-zinc-300 font-light leading-relaxed">
                              {milestone.whatILearned}
                            </p>
                          </div>

                          {/* 3. How It Influenced Next */}
                          <div className="p-4 rounded-2xl bg-violet-950/15 border border-violet-500/20 space-y-2">
                            <div className="font-mono text-[10px] uppercase tracking-wider text-[#A77CF2] font-bold flex items-center gap-1.5">
                              <ArrowRight className="w-3.5 h-3.5 text-[#A77CF2]" />
                              <span>HOW IT INFLUENCED NEXT</span>
                            </div>
                            <p className="text-xs text-zinc-200 font-medium leading-relaxed">
                              {milestone.howItInfluencedNext}
                            </p>
                          </div>

                        </div>

                        {/* Tags Strip */}
                        <div className="flex flex-wrap gap-1.5 pt-2">
                          {milestone.tags.map((tag) => (
                            <span 
                              key={tag}
                              className="px-2.5 py-0.5 rounded-full text-[10px] font-mono uppercase bg-white/[0.03] text-zinc-300 border border-white/5"
                            >
                              {tag}
                            </span>
                          ))}
                        </div>

                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
