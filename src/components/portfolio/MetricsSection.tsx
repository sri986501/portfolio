'use client';

import React, { useState, useEffect, useRef } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { 
  Code2, 
  Trophy, 
  Calendar, 
  Award, 
  GraduationCap, 
  Flame,
  ShieldCheck,
  CheckCircle2
} from 'lucide-react';

interface MetricItem {
  id: string;
  label: string;
  prefix?: string;
  targetValue: number;
  suffix: string;
  sublabel: string;
  icon: React.ComponentType<{ className?: string }>;
  verifiedBadge: string;
  accentColor: string;
  isFloat?: boolean;
}

export const MetricsSection: React.FC = () => {
  const { user, codingStats } = useDeveloperStore();
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);

  const metrics: MetricItem[] = [
    {
      id: 'm-leetcode',
      label: 'LeetCode Problems',
      targetValue: 500,
      suffix: '+',
      sublabel: 'Algorithmic DSA Problems',
      icon: Code2,
      verifiedBadge: '500+ Solved',
      accentColor: 'text-amber-400'
    },
    {
      id: 'm-total-solved',
      label: 'Problems Solved',
      targetValue: 1000,
      suffix: '+',
      sublabel: 'Across Coding Platforms',
      icon: Flame,
      verifiedBadge: '1000+ Across Platforms',
      accentColor: 'text-rose-400'
    },
    {
      id: 'm-contests',
      label: 'Competitive Contests',
      targetValue: 80,
      suffix: '+',
      sublabel: 'Global CP Contests Participated',
      icon: Calendar,
      verifiedBadge: '80+ Rounds',
      accentColor: 'text-sky-400'
    },
    {
      id: 'm-rating',
      label: 'Competitive Rating',
      targetValue: 1400,
      suffix: '+',
      sublabel: 'CodeChef & LeetCode Rating',
      icon: Trophy,
      verifiedBadge: '1400+ Rating',
      accentColor: 'text-violet-400'
    },
    {
      id: 'm-rank',
      label: 'College Standing',
      prefix: 'Top ',
      targetValue: 15,
      suffix: ' / 400+',
      sublabel: 'Among 400+ Students in College CP',
      icon: Award,
      verifiedBadge: 'Top 15 Rank',
      accentColor: 'text-emerald-400'
    },
    {
      id: 'm-cgpa',
      label: 'Engineering CGPA',
      targetValue: 8.43,
      suffix: '',
      sublabel: 'B.Tech AI & Data Science (KKIT)',
      icon: GraduationCap,
      verifiedBadge: 'Official Record',
      accentColor: 'text-indigo-400',
      isFloat: true
    }
  ];

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.15 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <section ref={sectionRef} className="py-20 relative bg-black/40 border-t border-b border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header & Verification Legend */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-12">
          <div className="space-y-1.5">
            <span className="font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold">
              Verified Quantitative Performance
            </span>
            <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight">
              Developer Metrics & Milestones
            </h2>
          </div>
          
          <div className="flex items-center gap-2 text-xs font-mono text-zinc-400 bg-white/[0.03] px-3 py-1.5 rounded-full border border-white/[0.06] w-max">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
            <span>Strictly verified profile facts — zero inflated claims</span>
          </div>
        </div>

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {metrics.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.id}
                className="p-5 rounded-2xl bg-[#0f0f15]/80 border border-white/[0.07] hover:border-violet-500/30 transition-all duration-300 flex flex-col justify-between space-y-4 group"
              >
                <div className="flex items-center justify-between">
                  <div className="w-8 h-8 rounded-xl bg-white/[0.04] flex items-center justify-center text-zinc-300 group-hover:scale-110 transition-transform">
                    <Icon className="w-4 h-4" />
                  </div>
                  <span className="text-[9px] font-mono px-1.5 py-0.5 rounded bg-white/[0.04] text-zinc-400 border border-white/[0.05]">
                    {item.verifiedBadge}
                  </span>
                </div>

                <div>
                  <div className={`text-2xl sm:text-3xl font-black font-mono tracking-tight ${item.accentColor}`}>
                    {item.prefix && <span>{item.prefix}</span>}
                    {isVisible ? (
                      item.isFloat ? item.targetValue.toFixed(2) : item.targetValue.toLocaleString()
                    ) : (
                      '0'
                    )}
                    <span className="text-xs font-normal text-zinc-400 ml-0.5">{item.suffix}</span>
                  </div>
                  
                  <h3 className="text-xs font-bold text-white mt-1">
                    {item.label}
                  </h3>
                  
                  <p className="text-[10px] font-mono text-zinc-500 mt-0.5">
                    {item.sublabel}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
