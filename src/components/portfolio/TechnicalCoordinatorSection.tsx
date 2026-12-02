'use client';

import React, { useState } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import { 
  Users2, 
  Calendar, 
  CheckCircle2, 
  ShieldAlert, 
  Trophy, 
  Globe, 
  Sparkles, 
  ChevronDown,
  Briefcase,
  HelpCircle,
  Clock,
  Layers
} from 'lucide-react';

interface CoordinatorMilestone {
  id: string;
  order: string;
  organization: string;
  role: string;
  period: string;
  location: string;
  badge: string;
  oneLineResponsibility: string;
  outcome: string;
  responsibilities: string[];
  teamsCoordinated: string[];
  challengesAddressed: string[];
  isConfirmed: boolean;
}

const CONFIRMED_MILESTONES: CoordinatorMilestone[] = [
  {
    id: 'icpc-ambassador',
    order: '01',
    organization: 'International Collegiate Programming Contest (ICPC)',
    role: 'Official ICPC Student Ambassador',
    period: '2024 — Present',
    location: 'KIT-Coimbatore Campus Chapter',
    badge: 'OFFICIAL APPOINTMENT',
    oneLineResponsibility: 'Mentoring student cohorts in algorithmic thinking and organizing contest onboarding drives.',
    outcome: 'Increased student participation in weekly LeetCode and CodeChef rated contests.',
    responsibilities: [
      'Promoted competitive programming and algorithmic thinking across student developer cohorts.',
      'Organized introductory problem-solving guidance and collegiate contest awareness drives.',
      'Assisted student teams with ICPC registration requirements and platform onboarding.'
    ],
    teamsCoordinated: [
      'First- and second-year computer science and AI student cohorts',
      'Campus competitive programming peer study groups'
    ],
    challengesAddressed: [
      'Addressed student intimidation surrounding algorithm time limits and strict memory constraints.',
      'Structured beginner-friendly progression paths from basic recursion to dynamic programming.'
    ],
    isConfirmed: true
  },
  {
    id: 'symposium-coordinator',
    order: '02',
    organization: 'Dept. of AI & Data Science — KIT Coimbatore',
    role: 'Student Technical Coordinator (Symposia & Events)',
    period: '2024 — 2026',
    location: 'Kalaignar Karunanidhi Institute of Technology',
    badge: 'COLLEGIATE COORDINATION',
    oneLineResponsibility: 'Managed laboratory readiness, system configurations, and timekeeping for coding contests.',
    outcome: 'Zero system downtime during timed collegiate code rounds across regional colleges.',
    responsibilities: [
      'Coordinated technical logistics for collegiate coding competitions and workshop tracks.',
      'Managed laboratory environment readiness, system allocations, and offline test runners.',
      'Scheduled round timelines, participant check-ins, and synchronized desk assignments.'
    ],
    teamsCoordinated: [
      'Student technical volunteer squad (8–12 members across event tracks)',
      'Departmental lab network and system assistants'
    ],
    challengesAddressed: [
      'Resolved lab workstation contention during peak multi-team coding contest rounds.',
      'Maintained synchronized timekeeping and transparent leaderboard tracking across batches.'
    ],
    isConfirmed: true
  },
  {
    id: 'hackathon-team-lead',
    order: '03',
    organization: 'Hacksphere 2.0 & Collegiate Sprints',
    role: 'Technical Team Lead & Sprint Coordinator',
    period: '2025 — 2026',
    location: 'National & Regional Hackathon Venues',
    badge: 'TECHNICAL LEADERSHIP',
    oneLineResponsibility: 'Led architecture scoping, sprint milestone decomposition, and Git merge reviews under 24h limits.',
    outcome: '100% on-time deployment of fully functional web prototypes to jury evaluation.',
    responsibilities: [
      'Led technical architecture scoping, milestone decomposition, and task assignments across 24h sprints.',
      'Enforced Git branch conventions and orchestrated midway merge reviews to avoid blocking dependencies.',
      'Spearheaded backend database schema design, endpoint contracts, and live demo testing routines.'
    ],
    teamsCoordinated: [
      'Cross-functional hackathon sprint teams (frontend, backend, ML contributors)',
      'Mentorship checkpoints with hackathon technical evaluators'
    ],
    challengesAddressed: [
      'Mitigated scope creep under aggressive 24-hour sprint clocks by prioritizing working vertical slices.',
      'Quickly debugged state synchronization bottlenecks between client interfaces and inference APIs.'
    ],
    isConfirmed: true
  }
];

export const TechnicalCoordinatorSection: React.FC = () => {
  const [expandedId, setExpandedId] = useState<string | null>(null);
  const shouldReduceMotion = useReducedMotion();

  const easeCurve = [0.22, 1, 0.36, 1] as const;

  const toggleExpand = (id: string) => {
    setExpandedId(prev => (prev === id ? null : id));
  };

  return (
    <section 
      id="coordination" 
      aria-label="Coordinator and Leadership Experience"
      className="py-16 sm:py-20 lg:py-24 bg-[#0B0C0F] text-white relative overflow-hidden border-t border-white/[0.08]"
    >
      {/* Background Radial Glow */}
      <div 
        className="absolute top-1/3 left-10 w-[500px] h-[500px] bg-violet-600/[0.04] rounded-full blur-[140px] pointer-events-none" 
        aria-hidden="true" 
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 space-y-10 sm:space-y-12 relative z-10">
        
        {/* Section Header: Compact & Strong */}
        <div className="space-y-3 max-w-2xl">
          <div className="flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A77CF2] animate-pulse" />
            <span className="font-mono text-[11px] text-[#A77CF2] uppercase tracking-[0.25em] font-semibold">
              DOCUMENTED LEADERSHIP
            </span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white leading-tight">
            Confirmed Leadership <span className="text-[#A77CF2]">&amp;</span> Coordination
          </h2>
          {/* Strict 1-sentence intro (<=15 words) */}
          <p className="text-sm sm:text-base text-zinc-300 font-normal leading-relaxed">
            Coordinating technical competitions, symposium operations, and fast-paced hackathon sprint teams.
          </p>
        </div>

        {/* Compact Vertical Timeline */}
        <div className="relative pl-6 sm:pl-10 lg:pl-12 space-y-6 sm:space-y-8">
          
          {/* Animated Vertical Timeline Line */}
          <div 
            className="absolute left-2.5 sm:left-4 top-4 bottom-4 w-[2px] bg-white/[0.08] pointer-events-none"
            aria-hidden="true"
          >
            <motion.div 
              initial={shouldReduceMotion ? { scaleY: 1 } : { scaleY: 0 }}
              whileInView={{ scaleY: 1 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.9, ease: easeCurve }}
              style={{ originY: 0 }}
              className="w-full h-full bg-gradient-to-b from-[#A77CF2] via-[#A77CF2]/50 to-transparent"
            />
          </div>

          {/* Timeline Milestones */}
          {CONFIRMED_MILESTONES.map((item, idx) => {
            const isExpanded = expandedId === item.id;

            return (
              <motion.div
                key={item.id}
                initial={shouldReduceMotion ? { opacity: 1, y: 0 } : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.5, delay: idx * 0.1, ease: easeCurve }}
                className="relative"
              >
                {/* Timeline Milestone Node Marker */}
                <div 
                  className="absolute -left-6 sm:-left-10 lg:-left-12 top-5 -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#141720] border-2 border-[#A77CF2] shadow-[0_0_12px_rgba(167,124,242,0.4)] flex items-center justify-center z-10"
                  aria-hidden="true"
                >
                  <span className="font-mono text-[9px] sm:text-[10px] font-bold text-white">
                    {item.order}
                  </span>
                </div>

                {/* Milestone Card */}
                <article 
                  className={`rounded-2xl bg-[#111318]/90 border transition-all duration-300 overflow-hidden ${
                    isExpanded 
                      ? 'border-[#A77CF2]/60 shadow-[0_0_24px_-6px_rgba(167,124,242,0.25)] bg-[#141722]' 
                      : 'border-white/[0.08] hover:border-[#A77CF2]/40 hover:bg-[#13161F]'
                  }`}
                >
                  <div className="p-5 sm:p-6 space-y-3.5">
                    
                    {/* Header Row: Role, Organization, Period */}
                    <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 border-b border-white/[0.06] pb-3">
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono tracking-wider uppercase bg-violet-500/10 text-[#A77CF2] border border-violet-500/25 font-semibold">
                            {item.badge}
                          </span>
                          <span className="font-mono text-[11px] text-zinc-400">
                            {item.location}
                          </span>
                        </div>
                        <h3 className="text-lg sm:text-xl font-bold uppercase tracking-tight text-white">
                          {item.role}
                        </h3>
                        <div className="text-xs text-zinc-300 font-medium">
                          {item.organization}
                        </div>
                      </div>

                      <div className="flex items-center gap-1.5 font-mono text-[11px] text-violet-300 bg-white/[0.03] px-3 py-1.5 rounded-lg border border-white/5 self-start sm:self-auto">
                        <Calendar className="w-3.5 h-3.5 text-[#A77CF2]" />
                        <span>{item.period}</span>
                      </div>
                    </div>

                    {/* Responsibility & Outcome */}
                    <div className="space-y-2 text-xs">
                      <div>
                        <span className="font-mono text-[10px] uppercase text-zinc-400 font-semibold block">
                          Core Responsibility:
                        </span>
                        <p className="text-zinc-300 font-light leading-relaxed">
                          {item.oneLineResponsibility}
                        </p>
                      </div>

                      <div className="p-2.5 rounded-xl bg-violet-950/20 border border-violet-500/20 flex items-start gap-2">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#A77CF2] shrink-0 mt-0.5" />
                        <span className="text-zinc-200 font-medium leading-relaxed text-[11px]">
                          Confirmed Outcome: {item.outcome}
                        </span>
                      </div>
                    </div>

                    {/* Expandable Breakdown Drawer */}
                    {isExpanded && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3, ease: easeCurve }}
                        className="pt-3 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs"
                      >
                        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1.5">
                          <span className="font-mono text-[10px] uppercase text-[#A77CF2] font-semibold block">
                            Key Responsibilities:
                          </span>
                          <ul className="space-y-1 text-zinc-300 text-[11px] font-light">
                            {item.responsibilities.map((r, i) => (
                              <li key={i} className="flex items-start gap-1.5">
                                <span className="text-[#A77CF2] mt-0.5">•</span>
                                <span>{r}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="p-3 rounded-xl bg-white/[0.02] border border-white/[0.05] space-y-1.5">
                          <span className="font-mono text-[10px] uppercase text-[#A77CF2] font-semibold block">
                            Teams &amp; Challenges Solved:
                          </span>
                          <div className="space-y-1 text-zinc-300 text-[11px] font-light">
                            <p className="text-zinc-400 font-mono text-[10px] uppercase">Coordinated:</p>
                            {item.teamsCoordinated.map((t, i) => (
                              <div key={i} className="pl-2 border-l border-white/10 text-zinc-300">
                                {t}
                              </div>
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    )}

                  </div>

                  {/* Card Footer with Expand Toggle */}
                  <div className="px-5 py-2.5 sm:px-6 bg-white/[0.015] border-t border-white/[0.06] flex items-center justify-between text-xs">
                    <span className="font-mono text-[10px] text-zinc-500 uppercase tracking-wider">
                      CONFIRMED EXPERIENCE
                    </span>

                    <button
                      onClick={() => toggleExpand(item.id)}
                      type="button"
                      aria-expanded={isExpanded}
                      aria-label={`${isExpanded ? 'Collapse' : 'Expand'} breakdown for ${item.role}`}
                      className="flex items-center gap-1 font-mono text-[10px] text-[#A77CF2] hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-[#A77CF2] rounded px-1.5 py-0.5"
                    >
                      <span>{isExpanded ? 'LESS' : 'DETAILS'}</span>
                      <ChevronDown 
                        className={`w-3.5 h-3.5 transition-transform duration-200 ${isExpanded ? 'rotate-180' : ''}`} 
                      />
                    </button>
                  </div>
                </article>
              </motion.div>
            );
          })}

          {/* Neutral Pending State for Missing / Additional Information */}
          <div className="relative">
            <div 
              className="absolute -left-6 sm:-left-10 lg:-left-12 top-5 -translate-x-1/2 w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-[#111318] border border-dashed border-white/20 flex items-center justify-center z-10"
              aria-hidden="true"
            >
              <Clock className="w-3 h-3 text-zinc-500" />
            </div>

            <article className="p-4 sm:p-5 rounded-2xl bg-white/[0.015] border border-dashed border-white/15 space-y-1.5">
              <div className="flex items-center gap-2">
                <span className="px-2 py-0.5 rounded text-[9px] font-mono uppercase bg-white/5 text-zinc-400 border border-white/10 font-medium">
                  NEUTRAL PENDING STATUS
                </span>
                <span className="font-mono text-xs text-zinc-400">
                  Future Leadership &amp; Organizing Engagements
                </span>
              </div>
              <p className="text-xs text-zinc-400 font-light leading-relaxed">
                Reserved for documented coordinator appointments and verified committee leadership. Zero unconfirmed claims published.
              </p>
            </article>
          </div>

        </div>

      </div>
    </section>
  );
};
