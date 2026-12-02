'use client';

import React from 'react';
import { 
  Briefcase, 
  GraduationCap, 
  Trophy, 
  Code2, 
  Brain, 
  Palette, 
  Calendar, 
  MapPin, 
  CheckCircle2 
} from 'lucide-react';

interface JourneyMilestone {
  id: string;
  categoryNumber: string;
  pillar: string;
  title: string;
  period: string;
  details: string;
  skills: string[];
  icon: React.ComponentType<{ className?: string }>;
}

const JOURNEY_MILESTONES: JourneyMilestone[] = [
  {
    id: 'j-education',
    categoryNumber: '01',
    pillar: 'EDUCATION',
    title: 'B.Tech Artificial Intelligence and Data Science',
    period: '2024 — Present',
    details: 'Kalaignar Karunanidhi Institute of Technology, Coimbatore. Consistent 8.43 academic CGPA with primary focus on algorithms, distributed databases, machine learning, and systems architecture.',
    skills: ['AI Foundations', 'Data Science', 'Data Structures & Algorithms', '8.43 CGPA'],
    icon: GraduationCap
  },
  {
    id: 'j-internship',
    categoryNumber: '02',
    pillar: 'INTERNSHIP',
    title: 'Full Stack Python Developer Intern',
    period: 'June 2025 — September 2025',
    details: 'Hands-on industry engineering developing robust full-stack applications, API contracts, automated services, and relational database integrations in Coimbatore.',
    skills: ['Python', 'Django', 'Flask', 'REST APIs', 'MySQL', 'Frontend', 'Backend', 'Automation', 'Git'],
    icon: Briefcase
  },
  {
    id: 'j-hackathons',
    categoryNumber: '03',
    pillar: 'HACKATHONS',
    title: 'Rapid Prototyping & Technical Innovation Sprints',
    period: '2025 — 2026',
    details: 'Active participation across national and regional hackathons including Hacksphere 2.0 (AI), PLUTUS\'25 Mineral Forecasting, GHCI\'25 AI Hackathon, AMD Slingshot, and BUILDATHON.',
    skills: ['Hacksphere 2.0', 'PLUTUS\'25', 'GHCI\'25 AI', 'AMD Slingshot', 'BUILDATHON'],
    icon: Trophy
  },
  {
    id: 'j-cp',
    categoryNumber: '04',
    pillar: 'COMPETITIVE PROGRAMMING',
    title: 'Algorithmic Problem Solving & Platform Benchmarks',
    period: 'Continuous',
    details: '500+ LeetCode problems, 1000+ problems solved across coding platforms, 80+ global contests, 1400+ peak contest rating, and Top 15 standing among 400+ students.',
    skills: ['500+ LeetCode', '1000+ Multi-Platform', '80+ Contests', '1400+ Rating', 'Top 15 / 400+'],
    icon: Code2
  },
  {
    id: 'j-ai-ml',
    categoryNumber: '05',
    pillar: 'AI / ML LEARNING',
    title: 'Applied Intelligence, NLP & Neural Networks',
    period: 'Continuous',
    details: 'Deep exploration of Natural Language Processing, TF-IDF vectorization, Cosine similarity ranking, and hybrid deep learning architectures (LSTM + CNN) for video transcription and automated notes.',
    skills: ['NLP', 'TF-IDF', 'Cosine Similarity', 'Speech Recognition', 'CNN & LSTM', 'Scikit-learn'],
    icon: Brain
  },
  {
    id: 'j-system-arch',
    categoryNumber: '06',
    pillar: 'SYSTEM ARCHITECTURE',
    title: 'Relational Database Schema & Distributed API Design',
    period: 'Continuous',
    details: 'Designing robust database schemas, Prisma ORM models, relational indexing strategies, and modular REST API endpoints for high-reliability web applications.',
    skills: ['Prisma ORM', 'PostgreSQL', 'Database Indexing', 'API Architecture', 'Relational Schemas'],
    icon: Code2
  },
  {
    id: 'j-anrf',
    categoryNumber: '07',
    pillar: 'ADVANCED WORKSHOP',
    title: 'ANRF Sponsored Workshop & Hands-on Session',
    period: '2025',
    details: '“Quantum Meets Cyber: Reinventing Sustainable Security for the Digital Age” — practical sessions on post-quantum cryptographic resilience and sustainable cybersecurity.',
    skills: ['Quantum Meets Cyber', 'ANRF Sponsored', 'Cybersecurity'],
    icon: Trophy
  }
];

export const ExperienceSection: React.FC = () => {
  return (
    <div className="space-y-0">
      
      {/* ================================================== */}
      {/* 16 — INTERNSHIP: REAL-WORLD EXPERIENCE */}
      {/* ================================================== */}
      <section 
        id="experience" 
        aria-label="Industry Experience"
        className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#0B0C0F] text-white relative overflow-hidden border-b border-white/[0.05]"
      >
        <div className="absolute top-1/3 left-0 w-[500px] h-[500px] bg-[#A77CF2]/[0.03] rounded-full blur-[160px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-16">
          
          {/* Section Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#A77CF2] uppercase font-bold">
                04 — EXPERIENCE
              </span>
            </div>

            <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.92]">
              REAL-WORLD<br />
              <span className="text-zinc-500 hover:text-white transition-colors duration-300">
                EXPERIENCE.
              </span>
            </h2>
          </div>

          {/* Clean Editorial Timeline Card for Internship */}
          <div className="rounded-[2rem] bg-[#101216]/95 border border-white/[0.08] p-8 sm:p-12 lg:p-16 space-y-8 relative overflow-hidden hover:border-[#A77CF2]/50 transition-all duration-400">
            <div className="absolute top-0 right-0 w-64 h-64 bg-[#A77CF2]/[0.05] rounded-full blur-3xl pointer-events-none" />

            {/* Role & Timing */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 border-b border-white/[0.07]">
              <div className="space-y-2">
                <span className="text-[11px] font-mono uppercase tracking-[0.2em] text-[#A77CF2] font-bold block">
                  TECHNICAL INTERNSHIP
                </span>
                <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase text-white tracking-tight">
                  FULL STACK PYTHON<br />DEVELOPER INTERN
                </h3>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-2 font-mono text-xs text-zinc-400">
                <span className="px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.08] text-white font-semibold">
                  June 2025 — September 2025
                </span>
                <span className="text-zinc-500 text-[11px]">Coimbatore, India</span>
              </div>
            </div>

            {/* Description Narrative */}
            <p className="text-base sm:text-lg text-zinc-300 leading-relaxed font-light max-w-3xl">
              Engineered full-stack features and API contracts using Python, Django, and Flask. Developed relational database schemas in MySQL, built server logic and automated workflows, and managed collaborative code releases via Git.
            </p>

            {/* Exact Required Technologies List */}
            <div className="space-y-3 pt-4">
              <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 block font-semibold">
                Technologies:
              </span>
              <div className="flex flex-wrap gap-2 font-mono text-xs">
                {[
                  'Python',
                  'Django',
                  'Flask',
                  'REST APIs',
                  'MySQL',
                  'Frontend Development',
                  'Backend Logic',
                  'Automation',
                  'Git'
                ].map((tech) => (
                  <span
                    key={tech}
                    className="px-4 py-2 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300 font-medium hover:border-[#A77CF2]/60 hover:text-white transition-all"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* ================================================== */}
      {/* 17 — HACKATHONS / ACTIVITIES / JOURNEY */}
      {/* ================================================== */}
      <section 
        id="journey" 
        aria-label="Developer Journey"
        className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]"
      >
        <div className="absolute top-1/2 right-0 w-[550px] h-[550px] bg-[#A77CF2]/[0.03] rounded-full blur-[170px] pointer-events-none" />

        <div className="max-w-7xl mx-auto relative z-10 space-y-20">
          
          {/* Section Header */}
          <div className="space-y-4">
            <div className="flex items-center gap-2.5">
              <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
              <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#A77CF2] uppercase font-bold">
                05 — JOURNEY
              </span>
            </div>

            <h2 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tighter leading-[0.88] select-none">
              BUILDING<br />
              <span className="text-zinc-500 hover:text-white transition-colors duration-300">
                OUTSIDE THE CLASSROOM.
              </span>
            </h2>
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
              Vertical trajectory across formal education, industry internship, competitive programming, hackathons, AI/ML exploration, and visual design.
            </p>
          </div>

          {/* Vertical Editorial Timeline (Clean & Non-Corporate) */}
          <div className="relative pl-6 sm:pl-10 lg:pl-12 border-l border-white/[0.1] space-y-12 sm:space-y-16">
            {JOURNEY_MILESTONES.map((item) => {
              const Icon = item.icon;

              return (
                <div key={item.id} className="relative group">
                  {/* Timeline Indicator Dot */}
                  <div className="absolute -left-[31px] sm:-left-[47px] lg:-left-[55px] top-2 w-3.5 h-3.5 rounded-full bg-[#090A0C] border-2 border-[#A77CF2] group-hover:bg-[#A77CF2] group-hover:scale-125 transition-all shadow-[0_0_12px_rgba(167,124,242,0.6)]" />

                  {/* Editorial Milestone Block */}
                  <div className="rounded-3xl bg-[#0E1015]/90 border border-white/[0.08] hover:border-[#A77CF2]/50 p-7 sm:p-10 space-y-5 transition-all duration-300">
                    
                    {/* Header: Pillar & Time */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-4 border-b border-white/[0.06]">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-mono font-bold text-[#A77CF2] tracking-wider">
                          {item.categoryNumber} / {item.pillar}
                        </span>
                      </div>
                      <span className="text-xs font-mono text-zinc-400">
                        {item.period}
                      </span>
                    </div>

                    {/* Title */}
                    <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight group-hover:text-white transition-colors">
                      {item.title}
                    </h3>

                    {/* Details */}
                    <p className="text-sm text-zinc-400 leading-relaxed font-light">
                      {item.details}
                    </p>

                    {/* Tags */}
                    <div className="flex flex-wrap gap-2 pt-2">
                      {item.skills.map((skill) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full text-xs font-mono bg-white/[0.03] border border-white/[0.07] text-zinc-300"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>

                  </div>
                </div>
              );
            })}
          </div>

        </div>
      </section>

    </div>
  );
};
