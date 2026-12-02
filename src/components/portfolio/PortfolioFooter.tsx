'use client';

import React, { useState, useEffect } from 'react';
import { usePortfolioMode } from '@/lib/store/usePortfolioMode';

export const PortfolioFooter: React.FC = () => {
  const { mode } = usePortfolioMode();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const isTech = !mounted || mode === 'technical';

  return (
    <footer 
      aria-label="Site Footer"
      className="py-12 sm:py-14 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-zinc-400 font-sans border-t border-white/[0.05]"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
        
        {/* Name & Titles */}
        <div className="space-y-2">
          <div className="font-mono text-sm sm:text-base font-black tracking-widest text-white uppercase">
            SRIPRABANCHAN V
          </div>
          <div className="font-mono text-xs uppercase tracking-wider text-zinc-400">
            {isTech ? (
              <>
                FULL STACK AI ENGINEER <span className="text-[#A77CF2]">×</span> CREATIVE TECHNOLOGIST
              </>
            ) : (
              <>
                CREATIVE THINKER <span className="text-red-500">×</span> DESIGNER &amp; COLLABORATOR
              </>
            )}
          </div>
        </div>

        {/* Brand Core Identity */}
        <div className="font-mono text-xs tracking-widest uppercase font-bold text-zinc-500 hidden md:block">
          {isTech ? 'BUILD. THINK. CREATE.' : 'CURIOSITY. CREATIVITY. COLLABORATION.'}
        </div>

        {/* Copyright Year */}
        <div className="font-mono text-xs uppercase tracking-widest text-zinc-400">
          © 2026
        </div>

      </div>
    </footer>
  );
};
