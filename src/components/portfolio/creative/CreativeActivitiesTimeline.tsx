'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { 
  Terminal, 
  Cpu, 
  Boxes, 
  Palette, 
  Calendar, 
  GraduationCap, 
  Users, 
  Code2,
  Flag
} from 'lucide-react';
import { CREATIVE_DATA, EventTimelineItem } from '@/lib/data/creativePortfolioData';

const ACTIVITY_ICONS: Record<string, React.ElementType> = {
  Terminal,
  Code2,
  Cpu,
  GraduationCap,
  Palette,
  Calendar,
  Boxes,
  Users,
};

export const CreativeActivitiesTimeline: React.FC = () => {
  return (
    <section id="nontech-activities" aria-label="Hackathons and Activities" className="py-20 sm:py-28 lg:py-32 bg-[#090A0D] text-white relative overflow-hidden border-t border-white/[0.06]">
      {/* Background Ambience */}
      <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-red-600/[0.035] rounded-full blur-[180px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-24 sm:space-y-32 relative z-10">
        
        {/* ============================================================== */}
        {/* 15 — HACKATHONS & EVENTS: WHERE I SHOW UP */}
        {/* ============================================================== */}
        <div className="space-y-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.events.eyebrow}
              </span>
            </div>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
              {CREATIVE_DATA.events.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 max-w-xl font-light">
              {CREATIVE_DATA.events.subtitle}
            </p>
          </div>

          {/* Animated Timeline Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {CREATIVE_DATA.events.timeline.map((ev: EventTimelineItem, idx: number) => (
              <motion.div
                key={ev.id}
                whileHover={{ y: -6 }}
                transition={{ duration: 0.2 }}
                className="p-7 rounded-[2rem] bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all duration-300 flex flex-col justify-between space-y-6 group cursor-default shadow-lg"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="px-3 py-1 rounded-full text-[10px] font-mono tracking-widest uppercase bg-red-500/10 text-red-300 border border-red-500/25">
                      {ev.badge}
                    </span>
                    <span className="font-mono text-[10px] text-zinc-500 font-bold">
                      #{idx + 1}
                    </span>
                  </div>

                  <div className="space-y-1">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-zinc-500 block">
                      {ev.category}
                    </span>
                    <h3 className="text-xl font-black uppercase tracking-tight text-white group-hover:text-red-400 transition-colors">
                      {ev.title}
                    </h3>
                  </div>

                  <p className="text-xs font-mono text-zinc-300 font-medium">
                    {ev.tagline}
                  </p>

                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {ev.focus}
                  </p>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between text-[11px] font-mono text-zinc-400">
                  <span>ROLE:</span>
                  <span className="text-white font-bold">{ev.role}</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ============================================================== */}
        {/* 16 — COLLEGE LIFE / ACTIVITIES: BEYOND ACADEMICS */}
        {/* ============================================================== */}
        <div className="space-y-12">
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <span className="w-2 h-2 rounded-full bg-red-500" />
              <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.activities.eyebrow}
              </span>
            </div>
            <h3 className="text-4xl sm:text-5xl font-black uppercase tracking-tight text-white">
              {CREATIVE_DATA.activities.sectionTitle}
            </h3>
            <p className="text-sm sm:text-base text-zinc-300 max-w-xl font-light">
              {CREATIVE_DATA.activities.intro}
            </p>
          </div>

          {/* Visual Activity Collage Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {CREATIVE_DATA.activities.categories.map((act) => {
              const Icon = ACTIVITY_ICONS[act.icon] || Boxes;

              return (
                <div
                  key={act.name}
                  className="p-6 rounded-3xl bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/30 hover:bg-[#130A0D] transition-all duration-300 space-y-4 group cursor-default"
                >
                  <div className="w-10 h-10 rounded-xl bg-white/[0.04] border border-red-500/20 flex items-center justify-center text-red-400 group-hover:scale-110 group-hover:bg-red-500 group-hover:text-white transition-all">
                    <Icon className="w-5 h-5" />
                  </div>

                  <div className="space-y-1.5">
                    <h4 className="text-lg font-black uppercase text-white group-hover:text-red-400 transition-colors">
                      {act.name}
                    </h4>
                    <p className="text-xs text-zinc-400 font-light leading-relaxed">
                      {act.desc}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
};
