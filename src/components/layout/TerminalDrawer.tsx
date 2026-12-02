'use client';

import React from 'react';
import { InteractiveTerminal } from '@/components/terminal/InteractiveTerminal';
import { X } from 'lucide-react';

interface TerminalDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

export const TerminalDrawer: React.FC<TerminalDrawerProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 backdrop-blur-sm p-4">
      <div className="w-full max-w-4xl h-[500px] glass-panel bg-slate-950 border border-slate-800 rounded-2xl relative overflow-hidden flex flex-col shadow-2xl">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:text-white z-20"
        >
          <X className="w-4 h-4" />
        </button>
        <InteractiveTerminal />
      </div>
    </div>
  );
};
