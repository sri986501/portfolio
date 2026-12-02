'use client';

import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Code2, Sparkles } from 'lucide-react';
import { usePortfolioMode, PortfolioMode } from '@/lib/store/usePortfolioMode';

interface PortfolioNavProps {
  onOpenTerminal?: () => void;
  currentMode?: PortfolioMode;
  onModeChange?: (mode: PortfolioMode) => void;
}

export const PortfolioNav: React.FC<PortfolioNavProps> = ({
  currentMode: propMode,
  onModeChange,
}) => {
  const { mode: storeMode, setMode: setStoreMode } = usePortfolioMode();
  const [mounted, setMounted] = useState(false);
  const [activeSection, setActiveSection] = useState('about');
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  // Use explicit prop mode if provided, otherwise fallback to store
  const activeMode: PortfolioMode = propMode 
    ? propMode 
    : (mounted && storeMode === 'non-technical' ? 'non-technical' : 'technical');

  const handleSelectMode = (newMode: PortfolioMode) => {
    if (onModeChange) {
      onModeChange(newMode);
    } else {
      setStoreMode(newMode);
    }
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  };

  // Technical navigation items (including moved activities, teamwork, community, leadership, journey)
  const technicalNavItems = [
    { label: 'ABOUT', href: '#about', id: 'about' },
    { label: 'SKILLS', href: '#skills', id: 'skills' },
    { label: 'PROJECTS', href: '#projects', id: 'projects' },
    { label: 'CODING', href: '#coding', id: 'coding' },
    { label: 'ACTIVITIES', href: '#activities', id: 'activities' },
    { label: 'TEAMWORK', href: '#collaboration', id: 'collaboration' },
    { label: 'LEADERSHIP', href: '#coordination', id: 'coordination' },
    { label: 'COMMUNITY', href: '#community', id: 'community' },
    { label: 'JOURNEY', href: '#journey', id: 'journey' },
    { label: 'ACHIEVEMENTS', href: '#achievements', id: 'achievements' },
    { label: 'RESUME', href: '#resume', id: 'resume' },
    { label: 'CONTACT', href: '#contact', id: 'contact' },
  ];

  // Non-Technical navigation items (focused exclusively on creative identity)
  const nonTechnicalNavItems = [
    { label: 'ABOUT', href: '#nontech-about', id: 'nontech-about' },
    { label: 'GALLERY', href: '#editorial-gallery', id: 'editorial-gallery' },
    { label: 'SKILLS', href: '#nontech-skills', id: 'nontech-skills' },
    { label: 'POSTERS', href: '#nontech-design', id: 'nontech-design' },
    { label: 'UI/UX', href: '#nontech-uiux', id: 'nontech-uiux' },
    { label: 'GAMING', href: '#nontech-gaming', id: 'nontech-gaming' },
    { label: 'VISION', href: '#nontech-vision', id: 'nontech-vision' },
  ];

  const currentNavItems = activeMode === 'technical' ? technicalNavItems : nonTechnicalNavItems;

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 40);

      const sectionIds = currentNavItems.map(item => item.id);
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 260 && rect.bottom >= 140) {
            setActiveSection(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [currentNavItems]);

  const handleNavClick = (e: React.MouseEvent, href: string) => {
    e.preventDefault();
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav 
      aria-label="Main Navigation"
      className="fixed top-3 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-auto max-w-[96vw] transition-all duration-300"
    >
      <div 
        className={`px-2 sm:px-3 py-1.5 sm:py-2 rounded-full bg-[#0B0C0F]/90 backdrop-blur-2xl border transition-all duration-300 flex items-center gap-1.5 sm:gap-2 shadow-[0_12px_40px_rgba(0,0,0,0.7)] ${
          isScrolled 
            ? (activeMode === 'technical' ? 'border-white/[0.18]' : 'border-red-500/30 shadow-[0_16px_50px_rgba(220,38,38,0.25)]')
            : 'border-white/[0.1]'
        }`}
      >
        {/* Brand Dot / Initials */}
        <a
          href={activeMode === 'technical' ? '#home' : '#nontech-hero'}
          onClick={(e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="px-2 py-1 hidden lg:flex items-center gap-2 group cursor-pointer"
          aria-label="Scroll to top"
        >
          <span 
            className="w-1.5 h-1.5 rounded-full transition-transform group-hover:scale-125"
            style={{ backgroundColor: activeMode === 'technical' ? '#A77CF2' : '#EF4444' }}
          />
          <span className="text-[10px] font-mono tracking-widest text-zinc-400 group-hover:text-white uppercase font-bold transition-colors">
            SV
          </span>
        </a>

        {/* Separator */}
        <div className="w-px h-3 bg-white/10 mx-0.5" />

        {/* Mode Switch Toggle Pill in Navbar */}
        <div 
          className="flex items-center p-0.5 rounded-full bg-black/50 border border-white/15 shrink-0 z-20 pointer-events-auto"
          role="group"
          aria-label="Portfolio Mode Toggle"
        >
          <button
            type="button"
            id="nav-tech-mode-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSelectMode('technical');
            }}
            className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer select-none active:scale-95 ${
              activeMode === 'technical'
                ? 'bg-gradient-to-r from-[#8C52EE] to-[#672CD6] text-white shadow-[0_0_14px_rgba(140,82,238,0.6)] ring-1 ring-[#A77CF2]/50'
                : 'text-zinc-400 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Switch to Technical Mode"
            aria-pressed={activeMode === 'technical'}
          >
            <Code2 className="w-3.5 h-3.5 text-purple-200" />
            <span>TECH</span>
          </button>

          <button
            type="button"
            id="nav-nontech-mode-btn"
            onClick={(e) => {
              e.preventDefault();
              e.stopPropagation();
              handleSelectMode('non-technical');
            }}
            className={`px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono tracking-wider font-bold transition-all duration-300 flex items-center gap-1.5 cursor-pointer select-none active:scale-95 ${
              activeMode === 'non-technical'
                ? 'bg-gradient-to-r from-[#DC2626] to-[#991B1B] text-white shadow-[0_0_14px_rgba(220,38,38,0.6)] ring-1 ring-red-400/50'
                : 'text-zinc-400 hover:text-white hover:bg-white/10'
            }`}
            aria-label="Switch to Non-Technical Mode"
            aria-pressed={activeMode === 'non-technical'}
          >
            <Sparkles className="w-3.5 h-3.5 text-red-200" />
            <span>NON-TECH</span>
          </button>
        </div>

        {/* Separator */}
        <div className="w-px h-3 bg-white/10 mx-0.5" />

        {/* Nav Links */}
        <div className="flex items-center gap-1 sm:gap-1.5 overflow-x-auto max-w-[75vw] sm:max-w-none scrollbar-none py-0.5">
          {currentNavItems.map((item) => {
            const isActive = activeSection === item.id;
            const accentColor = activeMode === 'technical' ? '#A77CF2' : '#EF4444';

            return (
              <a
                key={item.id}
                href={item.href}
                onClick={(e) => handleNavClick(e, item.href)}
                className={`group relative px-2.5 sm:px-3 py-1 rounded-full text-[10px] sm:text-[11px] font-mono tracking-widest uppercase transition-all duration-300 shrink-0 ${
                  isActive
                    ? 'text-black bg-white font-bold shadow-[0_0_20px_rgba(255,255,255,0.4)]'
                    : 'text-zinc-300 hover:text-black hover:bg-white font-medium'
                }`}
              >
                <span className="relative z-10 flex items-center gap-1">
                  {isActive && (
                    <span 
                      className="w-1 h-1 rounded-full inline-block" 
                      style={{ backgroundColor: accentColor }}
                    />
                  )}
                  {item.label}
                </span>
              </a>
            );
          })}
        </div>
      </div>
    </nav>
  );
};

