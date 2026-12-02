'use client';

import React, { useState } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { CalendarDays, Download, ChevronLeft, ChevronRight } from 'lucide-react';

export default function CalendarPage() {
  const { contests } = useDeveloperStore();
  const [currentMonth] = useState('July 2026');

  const daysInMonth = Array.from({ length: 31 }, (_, i) => i + 1);

  const downloadICSFile = () => {
    let icsContent = `BEGIN:VCALENDAR\nVERSION:2.0\nPRODID:-//DevOS Developer Calendar//EN\n`;
    contests.forEach((c) => {
      const d = new Date(c.startTime);
      const formatted = d.toISOString().replace(/-|:|\.\d\d\d/g, '');
      icsContent += `BEGIN:VEVENT\nSUMMARY:${c.title}\nDTSTART:${formatted}\nDESCRIPTION:Platform contest on ${c.platform}\nEND:VEVENT\n`;
    });
    icsContent += `END:VCALENDAR`;

    const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'devos-schedule.ics';
    link.click();
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <CalendarDays className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Smart Personal Calendar</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Centralized developer schedule for contests, hackathons, interview prep, project release deadlines, and certification exams.
          </p>
        </div>

        <button
          onClick={downloadICSFile}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs transition-all flex items-center gap-1.5 shadow-glow-accent"
        >
          <Download className="w-4 h-4" />
          <span>Export Apple / Outlook (.ics)</span>
        </button>
      </div>

      <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-white">{currentMonth}</h2>
        </div>

        <div className="grid grid-cols-7 gap-2 text-center text-xs font-mono text-slate-400 font-bold border-b border-slate-800 pb-2">
          <span>Sun</span><span>Mon</span><span>Tue</span><span>Wed</span><span>Thu</span><span>Fri</span><span>Sat</span>
        </div>

        <div className="grid grid-cols-7 gap-2 min-h-[360px]">
          {daysInMonth.map((day) => {
            const isToday = day === 29;
            const hasContest = day === 30 || day === 29;

            return (
              <div
                key={day}
                className={`p-2 rounded-xl border flex flex-col justify-between min-h-[70px] transition-all ${
                  isToday 
                    ? 'bg-indigo-600/10 border-indigo-500/50 shadow-glow-accent' 
                    : 'bg-slate-900/40 border-slate-800/80'
                }`}
              >
                <span className={`text-xs font-bold font-mono ${isToday ? 'text-indigo-400' : 'text-slate-300'}`}>{day}</span>
                {hasContest && (
                  <div className="p-1 rounded bg-indigo-500/20 text-indigo-300 text-[10px] font-mono font-bold truncate">
                    ⚡ Contest
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
