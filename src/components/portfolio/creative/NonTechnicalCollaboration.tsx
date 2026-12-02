'use client';

import React from 'react';
import { 
  Users, 
  HeartHandshake, 
  MessageSquare, 
  CheckCircle2, 
  Sparkles,
  Presentation,
  Lightbulb,
  MonitorPlay,
  CalendarCheck
} from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

const TOPIC_ICONS: Record<string, React.ElementType> = {
  'Team Discussions': MessageSquare,
  'Presentations': Presentation,
  'Explaining Ideas': Lightbulb,
  'Project Demonstrations': MonitorPlay,
  'Event Coordination': CalendarCheck,
  'Collaboration': Users,
};

export const NonTechnicalCollaboration: React.FC = () => {
  return (
    <section 
      id="nontech-personality" 
      aria-label="Teamwork and Communication"
      className="py-14 sm:py-18 bg-[#0C080B] text-white relative overflow-hidden border-t border-b border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-16 relative z-10">
        
        {/* Header */}
        <div className="space-y-3">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
              {NON_TECHNICAL_DATA.teamwork.eyebrow}
            </span>
          </div>
          <h2 className="font-nontech-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
            {NON_TECHNICAL_DATA.teamwork.sectionTitle}
          </h2>
        </div>

        {/* Teamwork Statement Card & Communication Channels */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          
          {/* Teamwork Statement Block (5 columns) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-8 sm:p-10 rounded-[2.5rem] bg-gradient-to-br from-[#180C11] via-[#10080C] to-[#0A0608] border border-red-500/25 shadow-2xl space-y-5">
              <div className="flex items-center gap-2.5 text-xs font-mono font-bold text-red-400 uppercase tracking-wider">
                <HeartHandshake className="w-4 h-4 text-red-400" />
                <span>TEAMWORK PHILOSOPHY</span>
              </div>

              <p className="font-nontech-body text-base sm:text-lg text-zinc-200 font-light leading-relaxed">
                {NON_TECHNICAL_DATA.teamwork.statement}
              </p>

              <div className="pt-4 border-t border-white/[0.08] flex items-center gap-2 text-xs font-mono text-zinc-400">
                <CheckCircle2 className="w-4 h-4 text-red-400" />
                <span>Accountability • Empathy • Shared Success</span>
              </div>
            </div>
          </div>

          {/* Communication Topics (7 columns) */}
          <div className="lg:col-span-7 space-y-6">
            <div className="space-y-1">
              <span className="text-xs font-mono text-red-400 uppercase tracking-widest font-bold">
                COMMUNICATION PRACTICE
              </span>
              <h3 className="font-nontech-heading text-2xl sm:text-3xl font-black uppercase text-white tracking-tight">
                Clear Expression &amp; Alignment
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {NON_TECHNICAL_DATA.teamwork.communicationTopics.map((topic, idx) => {
                const Icon = TOPIC_ICONS[topic] || Users;

                return (
                  <div
                    key={topic}
                    className="p-5 rounded-2xl bg-[#0E0A0D] border border-white/[0.08] hover:border-red-500/40 hover:bg-[#130A0D] transition-all space-y-2 group shadow-md"
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-8 h-8 rounded-xl bg-red-500/10 border border-red-500/20 flex items-center justify-center text-red-400 group-hover:bg-red-500 group-hover:text-white transition-all">
                        <Icon className="w-4 h-4" />
                      </div>
                      <span className="font-mono text-[10px] text-zinc-500">
                        0{idx + 1}
                      </span>
                    </div>

                    <h4 className="font-nontech-heading text-sm font-bold uppercase text-white group-hover:text-red-400 transition-colors">
                      {topic}
                    </h4>

                    <p className="font-nontech-body text-[11px] text-zinc-400 font-light leading-relaxed">
                      Practiced actively in hackathons, team sprints, and campus activities.
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
