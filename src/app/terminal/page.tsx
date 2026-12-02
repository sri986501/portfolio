'use client';

import React from 'react';
import { InteractiveTerminal } from '@/components/terminal/InteractiveTerminal';
import { Terminal as TerminalIcon } from 'lucide-react';

export default function TerminalPage() {
  return (
    <div className="space-y-6 font-sans">
      <div className="glass-panel p-6 rounded-3xl border border-slate-800">
        <div className="flex items-center gap-2">
          <TerminalIcon className="w-6 h-6 text-indigo-400" />
          <h1 className="text-2xl font-black text-white">Interactive Developer Terminal</h1>
        </div>
        <p className="text-xs text-slate-400 mt-1">
          Full interactive shell prompt supporting developer queries, theme switching, project inspection, and platform statistics.
        </p>
      </div>

      <div className="h-[520px]">
        <InteractiveTerminal />
      </div>
    </div>
  );
}
