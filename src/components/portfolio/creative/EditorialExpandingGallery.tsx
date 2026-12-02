'use client';

import React, { useState, useEffect, useRef, useCallback } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ArrowUpRight, 
  Clock, 
  Sparkles, 
  X, 
  Maximize2, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Layers, 
  Mail, 
  Phone, 
  Linkedin, 
  Github, 
  ExternalLink,
  ChevronRight,
  Eye,
  Sliders,
  Compass,
  ArrowRight
} from 'lucide-react';
import { 
  EDITORIAL_GALLERY_ROWS, 
  WORLD_CLOCK_ZONES, 
  GalleryRowItem, 
  GalleryPosterPreview 
} from '@/lib/data/editorialGalleryData';

interface EditorialExpandingGalleryProps {
  onSwitchToTech?: () => void;
}

export const EditorialExpandingGallery: React.FC<EditorialExpandingGalleryProps> = ({
  onSwitchToTech,
}) => {
  // Scoped active row state: null means all rows idle at equal heights
  const [activeRowIndex, setActiveRowIndex] = useState<number | null>(null);
  
  // Scoped gallery theme toggle (Dark Crimson Studio vs Deep Noir)
  const [galleryContrast, setGalleryContrast] = useState<'studio' | 'noir'>('studio');
  
  // Selected poster inside Poster Design row preview
  const [selectedPosterId, setSelectedPosterId] = useState<string>('p-band');
  
  // Modal / Lightbox state
  const [activeModalRow, setActiveModalRow] = useState<GalleryRowItem | null>(null);
  const [activeLightboxPoster, setActiveLightboxPoster] = useState<GalleryPosterPreview | null>(null);
  const [lightboxZoom, setLightboxZoom] = useState<number>(1);
  
  // Live World Clock state
  const [nowDate, setNowDate] = useState<Date | null>(null);
  const [mounted, setMounted] = useState<boolean>(false);

  // Fallback image failure tracker
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  // Clock ticker updated every second with Intl.DateTimeFormat
  useEffect(() => {
    setMounted(true);
    setNowDate(new Date());
    const interval = setInterval(() => {
      setNowDate(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  // Format world time dynamically with IANA time zones & dynamic abbreviations
  const formatZone = useCallback((zone: string, date: Date | null) => {
    if (!date) return { time: '--:--:--', abbr: '' };
    try {
      const formatter = new Intl.DateTimeFormat('en-US', {
        timeZone: zone,
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false,
        timeZoneName: 'short',
      });
      const parts = formatter.formatToParts(date);
      const h = parts.find((p) => p.type === 'hour')?.value || '00';
      const m = parts.find((p) => p.type === 'minute')?.value || '00';
      const s = parts.find((p) => p.type === 'second')?.value || '00';
      const tz = parts.find((p) => p.type === 'timeZoneName')?.value || '';
      return { time: `${h}:${m}:${s}`, abbr: tz };
    } catch {
      return { time: '--:--:--', abbr: '' };
    }
  }, []);

  // Keyboard navigation for gallery rows and modal escape
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (activeModalRow || activeLightboxPoster) {
        if (e.key === 'Escape') {
          setActiveModalRow(null);
          setActiveLightboxPoster(null);
          setLightboxZoom(1);
        }
        return;
      }

      if (e.key === 'ArrowDown') {
        setActiveRowIndex((prev) => (prev === null ? 0 : Math.min(prev + 1, EDITORIAL_GALLERY_ROWS.length - 1)));
      } else if (e.key === 'ArrowUp') {
        setActiveRowIndex((prev) => (prev === null ? 0 : Math.max(prev - 1, 0)));
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeModalRow, activeLightboxPoster]);

  const handleOpenRowStory = (row: GalleryRowItem, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveModalRow(row);
  };

  const handleOpenPosterLightbox = (poster: GalleryPosterPreview, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    setActiveLightboxPoster(poster);
    setLightboxZoom(1);
  };

  // Get active poster object for row 01
  const posterRow = EDITORIAL_GALLERY_ROWS.find((r) => r.id === 'posters');
  const currentActivePoster = posterRow?.posters?.find((p) => p.id === selectedPosterId) || posterRow?.posters?.[0];

  return (
    <section 
      id="editorial-gallery"
      aria-label="Editorial Expanding Creative Gallery"
      className={`relative w-full overflow-hidden transition-colors duration-500 border-t border-[var(--gallery-line)] ${
        galleryContrast === 'studio' ? 'bg-[#100C0D] text-[#F5F0EF]' : 'bg-[#080506] text-white'
      }`}
      style={{
        '--gallery-bg': galleryContrast === 'studio' ? '#100C0D' : '#080506',
        '--gallery-surface': galleryContrast === 'studio' ? '#1A1113' : '#12090B',
        '--gallery-accent': '#8F1025',
        '--gallery-bright': '#D72645',
        '--gallery-text': '#F5F0EF',
        '--gallery-muted': '#B9A9AB',
        '--gallery-line': 'rgba(215, 38, 69, 0.42)',
      } as React.CSSProperties}
    >
      {/* Editorial Grid Architectural Background Lines */}
      <div 
        className="absolute inset-0 pointer-events-none opacity-25" 
        style={{
          backgroundImage: 'linear-gradient(to right, rgba(215, 38, 69, 0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(215, 38, 69, 0.08) 1px, transparent 1px)',
          backgroundSize: '48px 48px',
        }}
      />
      
      {/* Subtle Ambient Radial Red Flare */}
      <div className="absolute top-1/4 right-0 w-[550px] h-[550px] bg-[#8F1025]/[0.08] rounded-full blur-[160px] pointer-events-none" />
      <div className="absolute bottom-10 left-0 w-[450px] h-[450px] bg-[#D72645]/[0.05] rounded-full blur-[140px] pointer-events-none" />

      {/* ==================================================================== */}
      {/* 3. GALLERY COMPACT HEADER AREA */}
      {/* ==================================================================== */}
      <header className="relative z-20 border-b border-[var(--gallery-line)] bg-[#100C0D]/90 backdrop-blur-md px-4 sm:px-8 lg:px-14 py-3 flex flex-wrap items-center justify-between gap-4">
        
        {/* Left: Brand Initials & Editorial Tag */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full border border-[var(--gallery-bright)]/60 bg-[#1A1113] flex items-center justify-center shadow-[0_0_15px_rgba(215,38,69,0.3)]">
            <span className="font-mono text-xs font-black tracking-widest text-[var(--gallery-bright)]">SV</span>
          </div>
          <div className="flex flex-col">
            <span className="font-mono text-[10px] tracking-[0.25em] text-[var(--gallery-muted)] uppercase">
              SRIPRABANCHAN V
            </span>
            <span className="font-mono text-[9px] tracking-wider text-[var(--gallery-bright)] font-semibold flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--gallery-bright)] animate-pulse" />
              ARCHIVE {'//'} 05 ROWS
            </span>
          </div>
        </div>

        {/* Center: Live World-Clock Ticker with Intl.DateTimeFormat */}
        <div 
          tabIndex={0}
          role="region" 
          aria-label="Live International World Clocks"
          className="flex-1 max-w-3xl overflow-x-auto scrollbar-none py-1 px-2 flex items-center gap-2 sm:gap-3 focus:outline-none focus:ring-1 focus:ring-[var(--gallery-bright)] rounded-lg"
        >
          <div className="flex items-center gap-1.5 text-[10px] font-mono text-[var(--gallery-muted)] uppercase tracking-wider shrink-0 mr-1">
            <Clock className="w-3.5 h-3.5 text-[var(--gallery-bright)] shrink-0" />
            <span className="hidden md:inline font-bold">WORLD CLOCK:</span>
          </div>

          {WORLD_CLOCK_ZONES.map((zoneItem) => {
            const { time, abbr } = formatZone(zoneItem.zone, nowDate);
            const isBrisbane = zoneItem.isHighlighted;

            return (
              <div
                key={zoneItem.city}
                className={`shrink-0 px-2.5 py-1 rounded-full text-[10px] font-mono flex items-center gap-1.5 border transition-all duration-300 ${
                  isBrisbane
                    ? 'bg-[#8F1025] text-white border-[#D72645] shadow-[0_0_12px_rgba(215,38,69,0.5)] ring-1 ring-[#D72645]/50'
                    : 'bg-[#1A1113]/80 text-[#B9A9AB] border-[rgba(215,38,69,0.2)] hover:border-[var(--gallery-bright)]/40 hover:text-white'
                }`}
                title={`${zoneItem.city} (${zoneItem.zone})`}
              >
                <span className={`font-bold ${isBrisbane ? 'text-white' : 'text-zinc-300'}`}>
                  {zoneItem.city}
                </span>
                <span className="text-[9px] opacity-75">{abbr}</span>
                <span className={`font-mono tabular-nums ${isBrisbane ? 'text-white font-black' : 'text-[var(--gallery-text)]'}`}>
                  {mounted ? time : '--:--:--'}
                </span>
              </div>
            );
          })}
        </div>

        {/* Right: Scoped Appearance Toggle (Scoped to Gallery Only) */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setGalleryContrast((prev) => (prev === 'studio' ? 'noir' : 'studio'))}
            className="px-2.5 py-1 rounded-full text-[10px] font-mono border border-[var(--gallery-line)] bg-[#1A1113] hover:border-[var(--gallery-bright)] text-[#B9A9AB] hover:text-white transition-all flex items-center gap-1.5 cursor-pointer"
            aria-label={`Toggle Scoped Gallery Appearance: currently ${galleryContrast}`}
            title="Toggle Scoped Gallery Contrast (Studio Crimson / Deep Noir)"
          >
            <Sliders className="w-3 h-3 text-[var(--gallery-bright)]" />
            <span className="hidden sm:inline">MODE:</span>
            <span className="font-bold text-[var(--gallery-bright)] uppercase">{galleryContrast}</span>
          </button>
        </div>
      </header>

      {/* ==================================================================== */}
      {/* 4. GALLERY INTRODUCTION (OVERSIZED EDITORIAL HEADING) */}
      {/* ==================================================================== */}
      <div className="relative z-10 px-4 sm:px-8 lg:px-14 pt-12 pb-8 sm:py-14 border-b border-[var(--gallery-line)]">
        <div className="max-w-6xl space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-[var(--gallery-bright)]" />
            <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--gallery-bright)] font-bold">
              MY CREATIVE WORLD
            </span>
            <span className="text-zinc-600">{'//'}</span>
            <span className="font-mono text-[11px] tracking-widest text-[#B9A9AB] uppercase">
              INTERACTIVE EDITORIAL COMPENDIUM
            </span>
          </div>

          <div className="flex flex-col md:flex-row md:items-baseline md:justify-between gap-4">
            <h1 className="font-road-range text-6xl sm:text-7xl lg:text-8xl xl:text-9xl uppercase tracking-tighter text-white leading-none font-black select-none">
              the gallery<span className="text-[var(--gallery-bright)]">.</span>
            </h1>
            <p className="max-w-md text-sm sm:text-base text-[#B9A9AB] font-light leading-relaxed">
              A visual journey through my ideas, design experiments, interests and ambitions.
            </p>
          </div>
        </div>

        {/* Gallery Quick Stats / Nav Strip */}
        <div className="mt-8 pt-4 border-t border-[rgba(215,38,69,0.2)] flex flex-wrap items-center justify-between text-[11px] font-mono text-[#B9A9AB] gap-4">
          <div className="flex items-center gap-4 sm:gap-6">
            <span>01 POSTERS</span>
            <span>•</span>
            <span>02 UI/UX</span>
            <span>•</span>
            <span>03 GAMING</span>
            <span>•</span>
            <span>04 STARTUP</span>
            <span>•</span>
            <span>05 JOURNEY</span>
          </div>
          <div className="text-[10px] text-[var(--gallery-muted)] tracking-wider">
            [HOVER OR KEYBOARD TO EXPAND {'//'} TAP ON TOUCH]
          </div>
        </div>
      </div>

      {/* ==================================================================== */}
      {/* 5 & 6. EXPANDING GALLERY ROWS (DESKTOP FLEX / MOBILE ACCORDION) */}
      {/* ==================================================================== */}
      <div 
        onPointerLeave={() => setActiveRowIndex(null)}
        className="relative z-10 w-full flex flex-col lg:min-h-[760px] xl:min-h-[820px] transition-all duration-500 divide-y divide-[var(--gallery-line)]"
      >
        {EDITORIAL_GALLERY_ROWS.map((row, index) => {
          const isActive = activeRowIndex === index;
          const isIdle = activeRowIndex === null;

          return (
            <article
              key={row.id}
              tabIndex={0}
              aria-label={`${row.number} ${row.title}: ${row.description}`}
              onMouseEnter={() => setActiveRowIndex(index)}
              onFocus={() => setActiveRowIndex(index)}
              onClick={() => setActiveRowIndex(isActive ? null : index)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  handleOpenRowStory(row);
                }
              }}
              style={{
                // Responsive flex proportion for desktop
                // Idle: flex-1 for all. Active: expanded row flex-[3.2], sibling rows flex-[0.7]
                flex: isActive ? '3.2 1 0%' : isIdle ? '1 1 0%' : '0.7 1 0%',
              }}
              className={`group relative w-full cursor-pointer transition-all duration-500 ease-[cubic-bezier(0.25,1,0.5,1)] focus:outline-none focus:ring-2 focus:ring-[var(--gallery-bright)] focus:ring-inset overflow-hidden ${
                isActive
                  ? 'bg-[#180E11] shadow-[inset_0_0_60px_rgba(215,38,69,0.12)]'
                  : 'bg-[#100C0D] hover:bg-[#140D0F]'
              }`}
            >
              {/* Active Indicator Crimson Left Accent Bar */}
              <div 
                className={`absolute left-0 top-0 bottom-0 w-1.5 transition-all duration-500 ${
                  isActive ? 'bg-[var(--gallery-bright)] shadow-[0_0_15px_rgba(215,38,69,0.8)]' : 'bg-transparent'
                }`} 
              />

              {/* ============================================================ */}
              {/* DESKTOP 4-COLUMN EDITORIAL ROW LAYOUT (Visible lg and up) */}
              {/* ============================================================ */}
              <div className="hidden lg:grid grid-cols-[130px_1fr_240px_360px] xl:grid-cols-[150px_1fr_260px_420px] h-full items-stretch w-full px-8 xl:px-14 py-4 xl:py-6">
                
                {/* 1. INDEX GUTTER (~110-150px) */}
                <div className="flex flex-col justify-between py-2 border-r border-[rgba(215,38,69,0.25)] pr-6">
                  <span 
                    className={`font-mono text-3xl xl:text-4xl font-black tracking-tighter transition-all duration-300 ${
                      isActive ? 'text-[var(--gallery-bright)] scale-105' : 'text-[var(--gallery-muted)]/40'
                    }`}
                  >
                    {row.number}
                  </span>
                  <span className="font-mono text-[10px] tracking-widest text-[#B9A9AB] uppercase">
                    ROW {'//'} 0{index + 1}
                  </span>
                </div>

                {/* 2. TITLE & SHORT DESCRIPTION (Flexible Main Column) */}
                <div className="flex flex-col justify-center px-8 xl:px-12 space-y-2.5 transition-transform duration-500 ease-out">
                  <div 
                    className={`transition-all duration-300 ${
                      isActive ? 'translate-x-3' : 'translate-x-0'
                    }`}
                  >
                    <h2 className="font-road-range text-3xl xl:text-4xl 2xl:text-5xl uppercase tracking-tight text-white font-bold group-hover:text-[var(--gallery-text)] flex items-center gap-3">
                      <span>{row.title}</span>
                      <ArrowRight 
                        className={`w-5 h-5 text-[var(--gallery-bright)] transition-all duration-300 ${
                          isActive ? 'opacity-100 translate-x-1' : 'opacity-0 -translate-x-2'
                        }`} 
                      />
                    </h2>
                  </div>

                  <p 
                    className={`text-xs xl:text-sm text-[#B9A9AB] font-light max-w-xl transition-all duration-300 ${
                      isActive ? 'opacity-100 line-clamp-3' : 'opacity-70 line-clamp-1'
                    }`}
                  >
                    {row.description}
                  </p>

                  {/* Active Explore Action Button */}
                  <div className={`pt-2 transition-all duration-300 ${isActive ? 'opacity-100 max-h-12' : 'opacity-0 max-h-0 overflow-hidden'}`}>
                    <button
                      onClick={(e) => handleOpenRowStory(row, e)}
                      className="px-4 py-1.5 rounded-full bg-[var(--gallery-bright)] hover:brightness-110 text-white font-mono text-[11px] font-bold tracking-widest uppercase transition-all shadow-[0_0_20px_rgba(215,38,69,0.4)] flex items-center gap-2 cursor-pointer active:scale-95"
                    >
                      <span>{row.actionLabel}</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* 3. CATEGORY TAGS COLUMN (~200-280px) */}
                <div className="flex flex-col justify-center px-6 border-l border-r border-[rgba(215,38,69,0.25)] space-y-2">
                  <span className="font-mono text-[9px] uppercase tracking-[0.2em] text-[var(--gallery-muted)]">
                    DISCIPLINES
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {row.categoryTags.map((tag, tIdx) => (
                      <span
                        key={tag}
                        style={{ transitionDelay: `${tIdx * 40}ms` }}
                        className={`px-2 py-0.5 rounded text-[10px] font-mono tracking-wider uppercase transition-all duration-300 ${
                          isActive
                            ? 'bg-[var(--gallery-surface)] text-white border border-[var(--gallery-bright)]/40 shadow-[0_0_8px_rgba(215,38,69,0.2)]'
                            : 'bg-white/[0.02] text-[#B9A9AB]/70 border border-white/5'
                        }`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* 4. LARGE IMAGE PANEL (~300-420px) */}
                <div className="relative h-full min-h-[140px] pl-6 flex items-center justify-center overflow-hidden">
                  <div className="relative w-full h-full rounded-lg overflow-hidden border border-[rgba(215,38,69,0.3)] bg-[#120B0D]">
                    
                    {/* Render specific poster image if poster row, otherwise row.imageSrc */}
                    <Image
                      src={
                        row.id === 'posters' && currentActivePoster?.imageSrc
                          ? currentActivePoster.imageSrc
                          : row.imageSrc
                      }
                      alt={row.imageAlt}
                      fill
                      sizes="(max-width: 1280px) 360px, 420px"
                      className={`object-cover object-center transition-all duration-700 ease-out ${
                        isActive
                          ? 'scale-100 opacity-100 brightness-100 filter-none'
                          : 'scale-105 opacity-60 brightness-75 grayscale-[30%]'
                      }`}
                    />

                    {/* Gradient Overlay for Editorial Depth */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#100C0D] via-transparent to-transparent opacity-60 pointer-events-none" />

                    {/* In Poster Row: Interactive Thumbnail Selector inside active row */}
                    {row.id === 'posters' && isActive && row.posters && (
                      <div className="absolute bottom-2 left-2 right-2 z-10 flex items-center justify-between bg-[#100C0D]/90 backdrop-blur-md p-1.5 rounded-md border border-[var(--gallery-bright)]/40">
                        <div className="flex items-center gap-1.5">
                          {row.posters.map((p) => (
                            <button
                              key={p.id}
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedPosterId(p.id);
                              }}
                              className={`w-7 h-9 rounded overflow-hidden border transition-all ${
                                selectedPosterId === p.id
                                  ? 'border-[var(--gallery-bright)] scale-105 shadow-[0_0_8px_rgba(215,38,69,0.6)]'
                                  : 'border-white/20 opacity-60 hover:opacity-100'
                              }`}
                              title={p.title}
                            >
                              <div className="relative w-full h-full">
                                <Image
                                  src={p.imageSrc}
                                  alt={p.title}
                                  fill
                                  sizes="28px"
                                  className="object-cover"
                                />
                              </div>
                            </button>
                          ))}
                        </div>
                        <button
                          onClick={(e) => handleOpenPosterLightbox(currentActivePoster!, e)}
                          className="px-2 py-1 rounded bg-[var(--gallery-bright)] text-white text-[9px] font-mono font-bold flex items-center gap-1 hover:brightness-110"
                          title="Full Screen Preview"
                        >
                          <Maximize2 className="w-2.5 h-2.5" />
                          <span>FULL</span>
                        </button>
                      </div>
                    )}

                    {/* Row badge indicator */}
                    <div className="absolute top-2 right-2 px-2 py-0.5 rounded text-[9px] font-mono uppercase bg-[#100C0D]/80 backdrop-blur-sm border border-white/10 text-white/90">
                      {row.detailCategory.split('//')[0]}
                    </div>
                  </div>
                </div>

              </div>

              {/* ============================================================ */}
              {/* MOBILE / TABLET STACKED ACCORDION (Visible below lg) */}
              {/* ============================================================ */}
              <div className="lg:hidden p-5 sm:p-7 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="font-mono text-2xl font-black text-[var(--gallery-bright)]">
                      {row.number}
                    </span>
                    <h2 className="font-road-range text-2xl sm:text-3xl uppercase tracking-tight text-white font-bold">
                      {row.title}
                    </h2>
                  </div>
                  <ChevronRight 
                    className={`w-5 h-5 text-[var(--gallery-bright)] transition-transform duration-300 ${
                      isActive ? 'rotate-90' : 'rotate-0'
                    }`} 
                  />
                </div>

                <p className="text-xs sm:text-sm text-[#B9A9AB] font-light leading-relaxed">
                  {row.description}
                </p>

                {/* Expanded Details on Touch / Active */}
                <div className={`space-y-4 pt-2 transition-all duration-300 ${isActive ? 'block' : 'hidden'}`}>
                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {row.categoryTags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-0.5 rounded text-[9px] font-mono tracking-wider uppercase bg-[#1A1113] text-[var(--gallery-text)] border border-[var(--gallery-bright)]/30"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Image Display */}
                  <div className="relative w-full h-56 rounded-lg overflow-hidden border border-[rgba(215,38,69,0.3)] bg-[#120B0D]">
                    <Image
                      src={
                        row.id === 'posters' && currentActivePoster?.imageSrc
                          ? currentActivePoster.imageSrc
                          : row.imageSrc
                      }
                      alt={row.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 500px"
                      className="object-cover object-center"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#100C0D] via-transparent to-transparent opacity-50" />
                  </div>

                  {/* Explore Button */}
                  <button
                    onClick={(e) => handleOpenRowStory(row, e)}
                    className="w-full py-2.5 rounded-lg bg-[var(--gallery-bright)] text-white font-mono text-xs font-bold tracking-widest uppercase flex items-center justify-center gap-2"
                  >
                    <span>{row.actionLabel}</span>
                    <ArrowUpRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

            </article>
          );
        })}
      </div>

      {/* ==================================================================== */}
      {/* 8. CONTACT CTA — GRID-LINED CALL-TO-ACTION */}
      {/* ==================================================================== */}
      <div className="relative z-10 border-t border-[var(--gallery-line)] bg-[#120B0D] px-4 sm:px-8 lg:px-14 py-16 sm:py-20">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Headline & Mission */}
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-[var(--gallery-bright)]" />
              <span className="font-mono text-xs uppercase tracking-[0.25em] text-[var(--gallery-bright)] font-bold">
                HAVE AN IDEA?
              </span>
            </div>
            
            <h2 className="font-road-range text-5xl sm:text-6xl lg:text-7xl uppercase tracking-tight text-white leading-none font-black">
              let&apos;s create<span className="text-[var(--gallery-bright)]">.</span>
            </h2>

            <p className="text-base sm:text-lg text-[#B9A9AB] font-light max-w-xl leading-relaxed">
              Open to meaningful collaborations, creative experiments and building something valuable.
            </p>
          </div>

          {/* Functional Verified Actions */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="mailto:kit28.24bad163@gmail.com"
                className="px-5 py-3 rounded-xl bg-[var(--gallery-surface)] hover:bg-[#221316] border border-[var(--gallery-line)] text-white font-mono text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 group shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
              >
                <Mail className="w-4 h-4 text-[var(--gallery-bright)] group-hover:scale-110 transition-transform" />
                <span>EMAIL ME</span>
              </a>

              <a
                href="tel:+916381168356"
                className="px-5 py-3 rounded-xl bg-[var(--gallery-surface)] hover:bg-[#221316] border border-[var(--gallery-line)] text-white font-mono text-xs font-bold tracking-wider uppercase transition-all flex items-center justify-center gap-2 group shadow-[0_4px_20px_rgba(0,0,0,0.5)]"
              >
                <Phone className="w-4 h-4 text-[var(--gallery-bright)] group-hover:scale-110 transition-transform" />
                <span>+91 6381168356</span>
              </a>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href="https://linkedin.com/in/sriprabanchan-vetriyazhagan"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-[#F5F0EF] font-mono text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 group"
              >
                <Linkedin className="w-4 h-4 text-[var(--gallery-bright)]" />
                <span>LINKEDIN</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>

              <a
                href="https://github.com/sri986501"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl bg-white/[0.03] hover:bg-white/[0.08] border border-white/10 text-[#F5F0EF] font-mono text-xs font-semibold tracking-wider uppercase transition-all flex items-center justify-center gap-2 group"
              >
                <Github className="w-4 h-4 text-[var(--gallery-bright)]" />
                <span>GITHUB</span>
                <ArrowUpRight className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100" />
              </a>
            </div>

            {onSwitchToTech && (
              <button
                onClick={onSwitchToTech}
                className="w-full mt-2 py-3 rounded-xl bg-gradient-to-r from-[#8F1025] to-[#D72645] hover:brightness-110 text-white font-mono text-xs font-black tracking-widest uppercase transition-all shadow-[0_0_25px_rgba(215,38,69,0.4)] flex items-center justify-center gap-2 cursor-pointer active:scale-95"
              >
                <span>SWITCH TO TECHNICAL MODE</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            )}
          </div>

        </div>
      </div>

      {/* ==================================================================== */}
      {/* ACCESSIBLE STORY MODAL (FOR EACH ROW) */}
      {/* ==================================================================== */}
      <AnimatePresence>
        {activeModalRow && (
          <div 
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-row-title"
            className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 lg:p-8 bg-black/85 backdrop-blur-xl"
            onClick={() => setActiveModalRow(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-2xl bg-[#140D0F] border border-[var(--gallery-bright)]/60 text-[#F5F0EF] shadow-[0_20px_70px_rgba(215,38,69,0.35)] p-6 sm:p-8 space-y-6"
            >
              {/* Modal Header */}
              <div className="flex items-start justify-between border-b border-[rgba(215,38,69,0.3)] pb-4">
                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-sm font-black text-[var(--gallery-bright)]">
                      {activeModalRow.number}
                    </span>
                    <span className="font-mono text-xs uppercase tracking-widest text-[#B9A9AB]">
                      {activeModalRow.detailCategory}
                    </span>
                  </div>
                  <h3 id="modal-row-title" className="font-road-range text-3xl sm:text-4xl uppercase tracking-tight text-white font-bold">
                    {activeModalRow.title}
                  </h3>
                </div>
                <button
                  onClick={() => setActiveModalRow(null)}
                  className="p-2 rounded-full bg-white/5 hover:bg-white/10 text-white border border-white/10 transition-colors"
                  aria-label="Close Story Modal"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Subheading & Story Body */}
              <div className="space-y-4">
                <h4 className="text-lg sm:text-xl font-semibold text-[var(--gallery-bright)]">
                  {activeModalRow.storyHeading}
                </h4>
                <p className="text-sm sm:text-base text-zinc-300 italic font-light">
                  {activeModalRow.storySubheading}
                </p>
                <div className="space-y-3 text-sm sm:text-base text-[#B9A9AB] leading-relaxed">
                  {activeModalRow.storyBody.map((paragraph, pIdx) => (
                    <p key={pIdx}>{paragraph}</p>
                  ))}
                </div>
              </div>

              {/* Key Highlights Table / Grid */}
              <div className="p-4 rounded-xl bg-[#1A1113] border border-[rgba(215,38,69,0.25)] space-y-2">
                <div className="font-mono text-xs uppercase tracking-wider text-[var(--gallery-bright)] font-bold">
                  VERIFIED FACT SHEET &amp; HIGHLIGHTS
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                  {activeModalRow.keyHighlights.map((item, hIdx) => (
                    <div key={hIdx} className="space-y-0.5">
                      <div className="font-mono text-[10px] uppercase text-[#B9A9AB]">{item.label}</div>
                      <div className="text-xs sm:text-sm font-medium text-white">{item.value}</div>
                    </div>
                  ))}
                </div>
              </div>

              {/* If Poster Row: Display gallery of authentic posters */}
              {activeModalRow.posters && activeModalRow.posters.length > 0 && (
                <div className="space-y-3 pt-2">
                  <div className="font-mono text-xs uppercase tracking-wider text-[var(--gallery-bright)] font-bold">
                    EXPLORE AUTHENTIC POSTER WORKS
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                    {activeModalRow.posters.map((poster) => (
                      <div
                        key={poster.id}
                        onClick={() => handleOpenPosterLightbox(poster)}
                        className="group/poster relative rounded-lg overflow-hidden border border-white/10 hover:border-[var(--gallery-bright)] cursor-pointer bg-[#0A070B] transition-all"
                      >
                        <div className="relative aspect-[4/5] w-full">
                          <Image
                            src={poster.imageSrc}
                            alt={poster.title}
                            fill
                            sizes="(max-width: 768px) 100vw, 300px"
                            className="object-cover group-hover/poster:scale-105 transition-transform duration-500"
                          />
                        </div>
                        <div className="p-2.5 space-y-1 bg-[#1A1113]">
                          <div className="text-xs font-bold text-white truncate">{poster.title}</div>
                          <div className="text-[10px] font-mono text-[#B9A9AB] truncate">{poster.clientContext}</div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Modal Footer Actions */}
              <div className="flex items-center justify-end gap-3 pt-4 border-t border-[rgba(215,38,69,0.3)]">
                <button
                  onClick={() => setActiveModalRow(null)}
                  className="px-5 py-2 rounded-full bg-white/10 hover:bg-white/15 text-white font-mono text-xs uppercase font-semibold"
                >
                  CLOSE
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* ==================================================================== */}
      {/* HIGH-RES LIGHTBOX VIEWER FOR POSTERS */}
      {/* ==================================================================== */}
      <AnimatePresence>
        {activeLightboxPoster && (
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Lightbox preview for ${activeLightboxPoster.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-2xl"
            onClick={() => setActiveLightboxPoster(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl max-h-[95vh] flex flex-col rounded-2xl bg-[#140D0F] border border-[var(--gallery-bright)] overflow-hidden shadow-[0_0_80px_rgba(215,38,69,0.4)]"
            >
              {/* Lightbox Header Bar */}
              <div className="flex items-center justify-between px-4 sm:px-6 py-3 border-b border-[rgba(215,38,69,0.3)] bg-[#1A1113]">
                <div className="space-y-0.5">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-[var(--gallery-bright)] font-bold">
                    AUTHENTIC POSTER INSPECTION
                  </span>
                  <h4 className="text-sm sm:text-base font-bold text-white">
                    {activeLightboxPoster.title}
                  </h4>
                </div>

                {/* Zoom & Close Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setLightboxZoom((prev) => Math.min(prev + 0.25, 2.5))}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setLightboxZoom((prev) => Math.max(prev - 0.25, 0.75))}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setLightboxZoom(1)}
                    className="p-1.5 rounded-lg bg-white/5 hover:bg-white/10 text-white"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setActiveLightboxPoster(null)}
                    className="p-1.5 rounded-lg bg-red-600/20 hover:bg-red-600/40 text-red-300 ml-2"
                    title="Close Lightbox"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Lightbox Body: Image & Metadata */}
              <div className="grid grid-cols-1 lg:grid-cols-12 flex-1 overflow-y-auto">
                <div className="lg:col-span-8 p-4 flex items-center justify-center bg-[#090607] overflow-hidden min-h-[400px]">
                  <div 
                    className="relative w-full max-w-[480px] aspect-[4/5] rounded-lg overflow-hidden border border-white/10 shadow-2xl transition-transform duration-200"
                    style={{ transform: `scale(${lightboxZoom})` }}
                  >
                    <Image
                      src={activeLightboxPoster.imageSrc}
                      alt={activeLightboxPoster.title}
                      fill
                      sizes="(max-width: 1024px) 100vw, 480px"
                      className="object-contain"
                    />
                  </div>
                </div>

                {/* Metadata Sidebar */}
                <div className="lg:col-span-4 p-6 bg-[#1A1113] border-t lg:border-t-0 lg:border-l border-[rgba(215,38,69,0.3)] space-y-4">
                  <div className="space-y-1">
                    <span className="font-mono text-[10px] text-[var(--gallery-bright)] uppercase tracking-wider">
                      CONTEXT &amp; CLIENT
                    </span>
                    <div className="text-sm font-semibold text-white">
                      {activeLightboxPoster.clientContext}
                    </div>
                    <div className="text-xs text-[#B9A9AB]">
                      {activeLightboxPoster.dateOrVenue}
                    </div>
                  </div>

                  <div className="space-y-1">
                    <span className="font-mono text-[10px] text-[var(--gallery-bright)] uppercase tracking-wider">
                      CONCEPT &amp; DESIGN RATIONALE
                    </span>
                    <p className="text-xs text-zinc-300 font-light leading-relaxed">
                      {activeLightboxPoster.description}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <span className="font-mono text-[10px] text-[var(--gallery-bright)] uppercase tracking-wider">
                      SPECIFICATIONS
                    </span>
                    <div className="flex flex-wrap gap-1">
                      {activeLightboxPoster.tags.map((tag) => (
                        <span key={tag} className="px-2 py-0.5 rounded text-[9px] font-mono bg-white/5 border border-white/10 text-white">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </section>
  );
};
