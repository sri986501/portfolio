'use client';

import React, { useState, useEffect } from 'react';
import { Sparkles, Code2, Database, Brain, Cpu, Layers, ExternalLink } from 'lucide-react';

interface OrbitNode {
  id: string;
  label: string;
  category: string;
  icon: React.ComponentType<{ className?: string }>;
  angleDeg: number;
  radius: number; // in pixels
  skills: string[];
  targetSection: string;
  color: string;
}

const ORBIT_NODES: OrbitNode[] = [
  {
    id: 'node-ai',
    label: 'AI & NLP',
    category: 'Intelligent Systems',
    icon: Brain,
    angleDeg: 0,
    radius: 190,
    skills: ['AI & Machine Learning', 'NLP & Deep Learning', 'TF-IDF & Cosine Similarity', 'LSTM, CNN & Scikit-Learn'],
    targetSection: '#projects',
    color: '#a855f7' // purple/violet
  },
  {
    id: 'node-python',
    label: 'PYTHON BACKEND',
    category: 'Core Engineering',
    icon: Cpu,
    angleDeg: 60,
    radius: 190,
    skills: ['Python, C++, Java', 'Django & Flask', 'REST APIs & Prisma', 'Automation & Backend Logic'],
    targetSection: '#skills',
    color: '#818cf8' // indigo
  },
  {
    id: 'node-nextjs',
    label: 'NEXT.JS & TS',
    category: 'Full-Stack Web',
    icon: Code2,
    angleDeg: 120,
    radius: 190,
    skills: ['Next.js App Router', 'TypeScript', 'Prisma ORM', 'HTML, CSS & JavaScript'],
    targetSection: '#projects',
    color: '#38bdf8' // sky
  },
  {
    id: 'node-databases',
    label: 'DATABASES',
    category: 'Data Persistence',
    icon: Database,
    angleDeg: 180,
    radius: 190,
    skills: ['MongoDB', 'MySQL', 'Supabase', 'Oracle'],
    targetSection: '#skills',
    color: '#34d399' // emerald
  },
  {
    id: 'node-cp',
    label: 'COMPETITIVE CP',
    category: 'Algorithmic Problem Solving',
    icon: Sparkles,
    angleDeg: 240,
    radius: 190,
    skills: ['500+ LeetCode Solved', '1000+ Across Platforms', '80+ Global Contests', 'Top 15 Rank', '1400+ Rating'],
    targetSection: '#coding',
    color: '#f59e0b' // amber
  },
  {
    id: 'node-creative',
    label: 'CREATIVE TECH',
    category: 'Visual Design & UI/UX',
    icon: Layers,
    angleDeg: 300,
    radius: 190,
    skills: ['Poster Designing', 'UI/UX Design', 'Visual Systems', 'Creative Technology'],
    targetSection: '#creative',
    color: '#ec4899' // pink
  }
];

export const DeveloperOrbit: React.FC = () => {
  const [activeNode, setActiveNode] = useState<OrbitNode | null>(null);
  const [isRotating, setIsRotating] = useState(true);
  const [rotationOffset, setRotationOffset] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);

  useEffect(() => {
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mediaQuery.matches);

    const handler = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mediaQuery.addEventListener('change', handler);
    return () => mediaQuery.removeEventListener('change', handler);
  }, []);

  // Subtle continuous rotation if not paused or reduced motion
  useEffect(() => {
    if (reducedMotion || !isRotating || activeNode) return;
    const interval = setInterval(() => {
      setRotationOffset((prev) => (prev + 0.15) % 360);
    }, 30);
    return () => clearInterval(interval);
  }, [reducedMotion, isRotating, activeNode]);

  const handleNodeClick = (node: OrbitNode) => {
    const el = document.querySelector(node.targetSection);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div 
      className="relative w-full max-w-[560px] h-[520px] mx-auto flex items-center justify-center select-none"
      onMouseEnter={() => setIsRotating(false)}
      onMouseLeave={() => setIsRotating(true)}
      aria-label="Interactive Developer Orbit System"
    >
      {/* Background ambient circular rings */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
        <div className="w-[440px] h-[440px] rounded-full border border-white/[0.06] animate-pulse"></div>
        <div className="w-[380px] h-[380px] rounded-full border border-dashed border-violet-500/20"></div>
        <div className="w-[280px] h-[280px] rounded-full border border-white/[0.04]"></div>
        <div className="w-[180px] h-[180px] rounded-full bg-violet-600/[0.03] blur-xl"></div>
      </div>

      {/* Central Identity Core */}
      <div className="relative z-10 flex flex-col items-center justify-center text-center p-6 w-44 h-44 rounded-full bg-[#0d0d12]/90 border border-violet-500/30 backdrop-blur-md shadow-[0_0_35px_rgba(168,85,247,0.18)]">
        <div className="w-2 h-2 rounded-full bg-emerald-400 animate-ping mb-2" />
        <span className="font-mono text-[9px] tracking-widest uppercase text-violet-400 font-bold">
          TECHNICAL × CREATIVE
        </span>
        <h3 className="font-black text-sm tracking-tight text-white mt-0.5">
          SRIPRABANCHAN
        </h3>
        <p className="text-[10px] text-zinc-300 font-mono mt-1 leading-tight">
          Full Stack AI &amp; Creative
        </p>
        <span className="mt-2 text-[9px] font-mono text-zinc-500 bg-white/[0.04] px-2 py-0.5 rounded-full border border-white/[0.08]">
          Interactive Orbit
        </span>
      </div>

      {/* Orbiting Satellite Nodes */}
      {ORBIT_NODES.map((node) => {
        const currentAngle = ((node.angleDeg + (reducedMotion ? 0 : rotationOffset)) * Math.PI) / 180;
        const x = Math.cos(currentAngle) * node.radius;
        const y = Math.sin(currentAngle) * node.radius;
        const Icon = node.icon;
        const isHovered = activeNode?.id === node.id;

        return (
          <div
            key={node.id}
            style={{
              transform: `translate(${x}px, ${y}px)`,
              transition: isHovered ? 'none' : 'transform 0.05s linear'
            }}
            className="absolute z-20"
          >
            <button
              onClick={() => handleNodeClick(node)}
              onMouseEnter={() => setActiveNode(node)}
              onMouseLeave={() => setActiveNode(null)}
              onFocus={() => setActiveNode(node)}
              onBlur={() => setActiveNode(null)}
              className={`group flex items-center gap-2 px-3 py-1.5 rounded-full backdrop-blur-md transition-all duration-200 border text-xs font-mono font-medium ${
                isHovered
                  ? 'bg-violet-950/90 border-violet-400 text-white shadow-[0_0_20px_rgba(168,85,247,0.4)] scale-110'
                  : 'bg-[#121218]/85 border-white/10 text-zinc-300 hover:border-violet-500/50 hover:text-white'
              }`}
              title={`Click to view ${node.label}`}
              aria-label={`${node.label} node - ${node.category}`}
            >
              <div 
                className="w-5 h-5 rounded-full flex items-center justify-center shrink-0 transition-transform group-hover:scale-110"
                style={{ backgroundColor: `${node.color}25` }}
              >
                <Icon className="w-3 h-3" />
              </div>
              <span className="text-[11px] font-semibold whitespace-nowrap">{node.label}</span>
            </button>
          </div>
        );
      })}

      {/* Hover Info Card Preview */}
      {activeNode && (
        <div 
          className="absolute bottom-4 z-30 pointer-events-none p-3.5 rounded-2xl bg-[#14141c]/95 border border-violet-500/40 backdrop-blur-xl shadow-2xl max-w-xs animate-in fade-in zoom-in-95 duration-150"
        >
          <div className="flex items-center justify-between gap-2 mb-1.5">
            <span className="text-[10px] font-mono uppercase tracking-wider text-violet-400 font-bold">
              {activeNode.category}
            </span>
            <span className="text-[9px] font-mono text-zinc-400 flex items-center gap-1">
              Click to navigate <ExternalLink className="w-2.5 h-2.5" />
            </span>
          </div>
          <div className="flex flex-wrap gap-1 mt-1.5">
            {activeNode.skills.map((skill, idx) => (
              <span
                key={idx}
                className="text-[10px] font-mono px-2 py-0.5 rounded-md bg-white/[0.06] text-zinc-200 border border-white/[0.08]"
              >
                {skill}
              </span>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
