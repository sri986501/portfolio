'use client';

import React from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { INITIAL_EDUCATION } from '@/lib/data/mockDeveloperData';
import { GraduationCap, Calendar, Award, MapPin } from 'lucide-react';

export const EducationSection: React.FC = () => {
  const { education } = useDeveloperStore();
  const eduList = (education && education.length > 0) ? education : INITIAL_EDUCATION;

  return (
    <section id="education" className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]">
      <div className="max-w-7xl mx-auto relative z-10">
        
        {/* Section Header */}
        <div className="space-y-2 mb-10">
          <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-emerald-400 font-semibold">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
            <span>Academic Background</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-white tracking-tight">
            Education
          </h2>
        </div>

        {/* Education Card */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
          {eduList.map((item) => (
            <div
              key={item.id}
              className="md:col-span-12 p-6 sm:p-8 rounded-3xl bg-[#0e0e14]/90 border border-white/[0.08] flex flex-col md:flex-row md:items-center justify-between gap-6"
            >
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-5 h-5 text-emerald-400" />
                  <span className="text-xs font-mono uppercase tracking-wider text-emerald-400 font-bold">
                    Undergraduate Degree
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-black text-white">
                  {item.degree}
                </h3>
                <p className="text-sm text-zinc-300">
                  {item.institution}
                </p>
                <div className="flex items-center gap-2 text-xs font-mono text-zinc-500">
                  <MapPin className="w-3.5 h-3.5 text-zinc-400" />
                  <span>Coimbatore, Tamil Nadu, India</span>
                </div>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col items-start md:items-end gap-3 shrink-0 font-mono text-xs">
                <div className="px-3.5 py-1.5 rounded-xl bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-bold">
                  {item.grade || 'CGPA: 8.43'}
                </div>
                <div className="text-zinc-400 flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                  <span>{item.startDate} – {item.endDate}</span>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
