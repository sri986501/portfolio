'use client';

import React, { useState, useEffect, useRef } from 'react';

interface StatItem {
  id: string;
  prefix?: string;
  value: number;
  suffix?: string;
  label: string;
  sublabel?: string;
}

const STATS_DATA: StatItem[] = [
  {
    id: 's1',
    value: 500,
    suffix: '+',
    label: 'LEETCODE PROBLEMS',
    sublabel: 'Algorithmic DSA problems solved'
  },
  {
    id: 's2',
    value: 1000,
    suffix: '+',
    label: 'PROBLEMS ACROSS PLATFORMS',
    sublabel: 'Consistent problem solving across platforms'
  },
  {
    id: 's3',
    value: 80,
    suffix: '+',
    label: 'COMPETITIVE PROGRAMMING CONTESTS',
    sublabel: 'Global contests participated'
  },
  {
    id: 's4',
    value: 1400,
    suffix: '+',
    label: 'RATING',
    sublabel: 'Peak competitive contest rating'
  },
  {
    id: 's5',
    prefix: 'TOP ',
    value: 15,
    suffix: '',
    label: 'AMONG 400+ STUDENTS',
    sublabel: 'College competitive ranking'
  }
];

export const AchievementsSection: React.FC = () => {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const [displayValues, setDisplayValues] = useState<number[]>(STATS_DATA.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !isVisible) {
          setIsVisible(true);
        }
      },
      { threshold: 0.25 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, [isVisible]);

  useEffect(() => {
    if (!isVisible) return;

    const duration = 1600; // ms
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      const progress = Math.min(elapsed / duration, 1);
      // Ease out cubic
      const eased = 1 - Math.pow(1 - progress, 3);

      setDisplayValues(STATS_DATA.map(stat => Math.floor(stat.value * eased)));

      if (progress < 1) {
        requestAnimationFrame(animate);
      }
    };

    requestAnimationFrame(animate);
  }, [isVisible]);

  return (
    <section 
      ref={sectionRef}
      id="achievements" 
      aria-label="Algorithmic Milestones and Statistics"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#0B0C0F] text-white relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Background Subtle Radial Glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[350px] bg-[#A77CF2]/[0.03] rounded-full blur-[160px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-16">
        
        {/* Section Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#A77CF2] uppercase font-bold">
              VERIFIED METRICS
            </span>
          </div>

          <h2 className="text-5xl sm:text-6xl lg:text-7xl font-black uppercase tracking-tighter leading-[0.92]">
            I LIKE<br />
            <span className="text-zinc-500 hover:text-white transition-colors duration-300">
              HARD PROBLEMS.
            </span>
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-1">
            <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
              Demonstrated algorithmic endurance and competitive problem solving benchmarks.
            </p>
            {/* Platforms: LeetCode, CodeChef, Codeforces, AtCoder */}
            <div className="flex flex-wrap gap-2 font-mono text-xs">
              {['LeetCode', 'CodeChef', 'Codeforces', 'AtCoder'].map((p) => (
                <span key={p} className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08] text-zinc-300">
                  {p}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Clean Editorial Statistics Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 sm:gap-8">
          {STATS_DATA.map((stat, idx) => {
            const currentVal = displayValues[idx];

            return (
              <div
                key={stat.id}
                className="group rounded-3xl bg-[#101216]/90 border border-white/[0.08] hover:border-[#A77CF2]/50 p-8 sm:p-9 flex flex-col justify-between transition-all duration-400 relative overflow-hidden"
              >
                {/* Micro Accent Glow */}
                <div className="absolute -top-10 -right-10 w-28 h-28 bg-[#A77CF2]/[0.05] rounded-full blur-xl group-hover:bg-[#A77CF2]/[0.15] transition-colors pointer-events-none" />

                <div className="space-y-4 relative z-10">
                  {/* Big Number Typography */}
                  <div className="text-4xl sm:text-5xl font-black text-white font-mono tracking-tight group-hover:text-[#A77CF2] transition-colors">
                    {stat.prefix || ''}{currentVal}{stat.suffix || ''}
                  </div>

                  {/* Clean Label */}
                  <h3 className="text-xs sm:text-sm font-black uppercase tracking-wider text-zinc-300 group-hover:text-white transition-colors font-mono leading-snug">
                    {stat.label}
                  </h3>

                  {stat.sublabel && (
                    <p className="text-[11px] text-zinc-500 font-sans leading-relaxed pt-1">
                      {stat.sublabel}
                    </p>
                  )}
                </div>

                <div className="pt-6 mt-6 border-t border-white/[0.05] flex items-center justify-between text-[10px] font-mono text-zinc-500">
                  <span>0{idx + 1} / METRIC</span>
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
