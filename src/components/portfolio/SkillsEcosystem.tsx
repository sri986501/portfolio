'use client';

import React from 'react';
import { 
  Code2, 
  Layers, 
  Terminal, 
  Database, 
  Brain, 
  Wrench, 
  Sparkles,
  BarChart3
} from 'lucide-react';

interface SkillCategory {
  id: string;
  categoryNumber: string;
  title: string;
  icon: React.ComponentType<{ className?: string }>;
  skills: string[];
}

const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: 'programming',
    categoryNumber: '01',
    title: 'PROGRAMMING',
    icon: Code2,
    skills: ['Python', 'C++', 'Java', 'TypeScript', 'C']
  },
  {
    id: 'frontend',
    categoryNumber: '02',
    title: 'FRONTEND',
    icon: Layers,
    skills: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'Next.js']
  },
  {
    id: 'backend',
    categoryNumber: '03',
    title: 'BACKEND',
    icon: Terminal,
    skills: ['Python', 'Django', 'Flask', 'REST APIs', 'Prisma']
  },
  {
    id: 'databases',
    categoryNumber: '04',
    title: 'DATABASES',
    icon: Database,
    skills: ['MongoDB', 'MySQL', 'Supabase', 'Oracle']
  },
  {
    id: 'ai-ml',
    categoryNumber: '05',
    title: 'AI / ML',
    icon: Brain,
    skills: [
      'Artificial Intelligence',
      'Machine Learning',
      'NLP',
      'Deep Learning',
      'TF-IDF',
      'Cosine Similarity',
      'Speech Recognition',
      'Semantic Analysis',
      'LSTM',
      'CNN',
      'Scikit-learn'
    ]
  },
  {
    id: 'ai-assisted',
    categoryNumber: '06',
    title: 'AI-ASSISTED DEVELOPMENT',
    icon: Sparkles,
    skills: ['Antigravity', 'Cursor', 'VS Code', 'Claude']
  },
  {
    id: 'data-bi',
    categoryNumber: '07',
    title: 'DATA / BI',
    icon: BarChart3,
    skills: ['Tableau', 'Power BI']
  },
  {
    id: 'tools',
    categoryNumber: '08',
    title: 'TOOLS',
    icon: Wrench,
    skills: ['Git', 'GitHub', 'Supabase']
  }
];

export const SkillsEcosystem: React.FC = () => {
  return (
    <section 
      id="skills" 
      aria-label="Technical Skills Ecosystem"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Soft Background Backlight */}
      <div className="absolute top-1/2 right-0 w-[500px] h-[500px] bg-[#A77CF2]/[0.03] rounded-full blur-[150px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Editorial Section Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#A77CF2] uppercase font-bold">
              TECHNICAL COMPETENCIES
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.92]">
            WHAT I<br />
            <span className="text-zinc-500 hover:text-white transition-colors duration-300">
              BUILD WITH.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            Core engineering languages, databases, machine learning architectures, AI-assisted development tooling, and data intelligence.
          </p>
        </div>

        {/* Elegant Editorial Cards Grid (NO progress bars, NO fake percentages) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SKILL_CATEGORIES.map((cat) => {
            const Icon = cat.icon;
            const isWide = cat.id === 'ai-ml';

            return (
              <div
                key={cat.id}
                className={`group rounded-3xl bg-[#0F1115]/90 border border-white/[0.08] hover:border-[#A77CF2]/50 hover:bg-[#12151B] p-8 sm:p-9 flex flex-col justify-between transition-all duration-400 relative overflow-hidden ${
                  isWide ? 'md:col-span-2 lg:col-span-2' : ''
                }`}
              >
                {/* Subtle Hover Backlight */}
                <div className="absolute top-0 right-0 w-36 h-36 bg-[#A77CF2]/[0.05] rounded-full blur-2xl group-hover:bg-[#A77CF2]/[0.12] transition-colors pointer-events-none" />

                <div className="space-y-6 relative z-10">
                  {/* Card Header: Category Number & Icon */}
                  <div className="flex items-center justify-between pb-4 border-b border-white/[0.06]">
                    <div className="flex items-center gap-2.5 font-mono text-xs text-[#A77CF2] font-bold tracking-widest">
                      <span>{cat.categoryNumber}</span>
                      <span className="text-zinc-600">/</span>
                      <span className="text-zinc-400">STACK</span>
                    </div>

                    <div className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/[0.08] flex items-center justify-center text-zinc-300 group-hover:text-[#A77CF2] group-hover:border-[#A77CF2]/30 transition-all">
                      <Icon className="w-4 h-4" />
                    </div>
                  </div>

                  {/* Category Title */}
                  <h3 className="text-2xl font-black uppercase tracking-tight text-white group-hover:text-white transition-colors">
                    {cat.title}
                  </h3>

                  {/* Skills List as Editorial Pills */}
                  <div className="flex flex-wrap gap-2 pt-2">
                    {cat.skills.map((skill) => (
                      <span
                        key={skill}
                        className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/[0.03] border border-white/[0.07] text-zinc-300 group-hover:border-white/[0.12] group-hover:text-white hover:!border-[#A77CF2]/60 hover:!bg-[#A77CF2]/10 transition-all"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Subtle Card Footer Indicator */}
                <div className="pt-6 mt-6 border-t border-white/[0.05] flex items-center justify-between text-[11px] font-mono text-zinc-500 relative z-10">
                  <span>{cat.skills.length} technologies</span>
                  <span className="w-1.5 h-1.5 rounded-full bg-[#A77CF2]/40 group-hover:bg-[#A77CF2] transition-colors" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
