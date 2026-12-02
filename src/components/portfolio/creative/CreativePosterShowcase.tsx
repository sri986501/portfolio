'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Sparkles, 
  X, 
  Maximize2, 
  Layers, 
  ExternalLink,
  Info,
  FileQuestion,
  Tag,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  Grid,
  SlidersHorizontal,
  CheckCircle2,
  Calendar,
  MapPin,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Palette
} from 'lucide-react';
import { CREATIVE_DATA, PosterItem } from '@/lib/data/creativePortfolioData';

export const CreativePosterShowcase: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [direction, setDirection] = useState<number>(1);
  const [isAutoplay, setIsAutoplay] = useState<boolean>(true);
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'carousel' | 'grid'>('carousel');
  const [activeModalPoster, setActiveModalPoster] = useState<PosterItem | null>(null);
  const [modalZoom, setModalZoom] = useState<number>(1);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  const postersList = CREATIVE_DATA.posters.items || [];

  const filteredPosters = selectedCategory === 'ALL'
    ? postersList
    : selectedCategory === 'AUTHENTIC'
    ? postersList.filter(p => p.isAuthentic)
    : postersList.filter(p => p.category === selectedCategory);

  // Keep index in bounds when category changes
  useEffect(() => {
    setCurrentIndex(0);
  }, [selectedCategory]);

  const totalSlides = filteredPosters.length;
  const currentPoster = filteredPosters[currentIndex] || filteredPosters[0];

  // Next Slide Handler
  const handleNext = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(1);
    setCurrentIndex(prev => (prev + 1) % totalSlides);
  }, [totalSlides]);

  // Previous Slide Handler
  const handlePrev = useCallback(() => {
    if (totalSlides <= 1) return;
    setDirection(-1);
    setCurrentIndex(prev => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  // Select Specific Slide
  const handleSelectSlide = (idx: number) => {
    if (idx === currentIndex) return;
    setDirection(idx > currentIndex ? 1 : -1);
    setCurrentIndex(idx);
  };

  // Autoplay Timer (Advances every 6 seconds if active, not hovered, and in carousel mode)
  useEffect(() => {
    if (!isAutoplay || isHovered || viewMode !== 'carousel' || totalSlides <= 1 || activeModalPoster !== null) {
      return;
    }
    const timer = setInterval(() => {
      handleNext();
    }, 6000);
    return () => clearInterval(timer);
  }, [isAutoplay, isHovered, viewMode, totalSlides, handleNext, activeModalPoster]);

  // Keyboard navigation
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (activeModalPoster) {
      if (e.key === 'Escape') {
        setActiveModalPoster(null);
        setModalZoom(1);
      } else if (e.key === 'ArrowRight') {
        const curIdx = filteredPosters.findIndex(p => p.id === activeModalPoster.id);
        if (curIdx !== -1 && curIdx < filteredPosters.length - 1) {
          setActiveModalPoster(filteredPosters[curIdx + 1]);
          setModalZoom(1);
        } else if (curIdx !== -1) {
          setActiveModalPoster(filteredPosters[0]);
          setModalZoom(1);
        }
      } else if (e.key === 'ArrowLeft') {
        const curIdx = filteredPosters.findIndex(p => p.id === activeModalPoster.id);
        if (curIdx > 0) {
          setActiveModalPoster(filteredPosters[curIdx - 1]);
          setModalZoom(1);
        } else if (curIdx === 0) {
          setActiveModalPoster(filteredPosters[filteredPosters.length - 1]);
          setModalZoom(1);
        }
      }
      return;
    }

    if (viewMode === 'carousel') {
      if (e.key === 'ArrowRight') {
        handleNext();
      } else if (e.key === 'ArrowLeft') {
        handlePrev();
      } else if (e.key === ' ') {
        e.preventDefault();
        setIsAutoplay(prev => !prev);
      }
    }
  }, [activeModalPoster, filteredPosters, viewMode, handleNext, handlePrev]);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  // Lightbox body scroll lock
  useEffect(() => {
    if (activeModalPoster) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [activeModalPoster]);

  const handleImageError = (posterId: string) => {
    setFailedImages(prev => ({ ...prev, [posterId]: true }));
  };

  // Animation variants for carousel slide transition
  const slideVariants = {
    enter: (dir: number) => ({
      x: dir > 0 ? 120 : -120,
      opacity: 0,
      scale: 0.94,
    }),
    center: {
      x: 0,
      opacity: 1,
      scale: 1,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 28 },
        opacity: { duration: 0.4 },
        scale: { duration: 0.4 },
      },
    },
    exit: (dir: number) => ({
      x: dir > 0 ? -120 : 120,
      opacity: 0,
      scale: 0.94,
      transition: {
        x: { type: 'spring', stiffness: 280, damping: 28 },
        opacity: { duration: 0.28 },
      },
    }),
  };

  const activeColor = currentPoster?.highlightColor || '#EF4444';

  return (
    <section 
      id="nontech-design" 
      aria-label="Creative Poster Showcase" 
      className="py-20 sm:py-28 lg:py-32 bg-[#0A070B] text-white relative overflow-hidden select-none"
    >
      {/* Dynamic Ambient Responsive Radial Glow that reacts to the active poster's palette */}
      <div 
        className="absolute top-1/4 right-1/4 w-[650px] h-[650px] rounded-full blur-[200px] pointer-events-none transition-all duration-1000 opacity-20"
        style={{ backgroundColor: activeColor }}
      />
      <div className="absolute bottom-1/3 left-1/4 w-[500px] h-[500px] bg-rose-950/[0.08] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-10 sm:space-y-14 relative z-10">
        
        {/* ================================================== */}
        {/* HEADER & CONTROLS */}
        {/* ================================================== */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 pb-4 border-b border-white/[0.08]">
          <div className="space-y-3 max-w-2xl">
            <div className="flex items-center gap-3">
              <span className="w-2.5 h-2.5 rounded-full bg-red-500 animate-ping" />
              <span className="font-harry-p text-sm text-[#D4AF37] uppercase tracking-[0.25em] font-bold">
                {CREATIVE_DATA.posters.eyebrow}
              </span>
            </div>
            <h2 className="font-road-range text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white leading-[0.95]">
              {CREATIVE_DATA.posters.sectionTitle}
            </h2>
            <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
              &ldquo;{CREATIVE_DATA.posters.description}&rdquo;
            </p>
          </div>

          {/* Mode Switcher + Category Filters */}
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-3">
            {/* View Mode Toggle (Carousel vs Grid) */}
            <div className="flex items-center p-1 rounded-full bg-white/[0.05] border border-white/[0.1] backdrop-blur-md">
              <button
                onClick={() => setViewMode('carousel')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  viewMode === 'carousel'
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold shadow-lg shadow-red-600/30'
                    : 'text-zinc-400 hover:text-white'
                }`}
                aria-label="Carousel slideshow view"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>SLIDESHOW</span>
              </button>
              <button
                onClick={() => setViewMode('grid')}
                className={`flex items-center gap-2 px-3.5 py-1.5 rounded-full text-xs font-mono tracking-wider transition-all cursor-pointer ${
                  viewMode === 'grid'
                    ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white font-bold shadow-lg shadow-red-600/30'
                    : 'text-zinc-400 hover:text-white'
                }`}
                aria-label="Gallery grid view"
              >
                <Grid className="w-3.5 h-3.5" />
                <span>GRID</span>
              </button>
            </div>

            {/* Category Filter Pills */}
            <div className="flex items-center gap-1.5 flex-wrap p-1.5 rounded-full bg-white/[0.04] border border-red-500/20 backdrop-blur-md">
              {CREATIVE_DATA.posters.categories.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3 py-1 rounded-full text-[11px] font-mono tracking-wider transition-all duration-300 cursor-pointer ${
                    selectedCategory === cat
                      ? 'bg-gradient-to-r from-red-600 to-rose-600 text-white shadow-lg shadow-red-600/30 font-bold'
                      : 'text-zinc-400 hover:text-white hover:bg-white/[0.06]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Informational Verification Callout */}
        <div className="px-5 py-3 rounded-2xl bg-gradient-to-r from-red-950/30 via-white/[0.02] to-transparent border border-red-500/20 flex flex-wrap items-center justify-between gap-4 text-xs font-mono text-zinc-300">
          <div className="flex items-center gap-3">
            <Sparkles className="w-4 h-4 text-[#D4AF37] shrink-0" />
            <span>
              <strong className="text-white">Authentic Creations Featured:</strong> Real poster designs for college rock concerts, digital consultancy services, and cultural wedding celebrations.
            </span>
          </div>
          <div className="flex items-center gap-3 text-[11px] text-zinc-400">
            <span className="inline-flex items-center gap-1.5 text-emerald-400 font-bold">
              <CheckCircle2 className="w-3.5 h-3.5" /> High-Resolution Verified
            </span>
            <span className="hidden sm:inline text-zinc-500">•</span>
            <span className="hidden sm:inline">Use <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-200">←</kbd> <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-200">→</kbd> to browse</span>
          </div>
        </div>

        {/* ================================================== */}
        {/* CAROUSEL SLIDESHOW VIEW */}
        {/* ================================================== */}
        {viewMode === 'carousel' && (
          <div 
            className="space-y-8"
            onMouseEnter={() => setIsHovered(true)}
            onMouseLeave={() => setIsHovered(false)}
          >
            {/* MAIN SHOWCASE STAGE */}
            <div className="relative rounded-[2.5rem] bg-gradient-to-br from-[#140A10] via-[#0D070B] to-[#080507] border border-white/[0.1] shadow-2xl overflow-hidden p-6 sm:p-10 lg:p-12">
              
              {/* Dynamic Accent Lighting Behind Active Slide */}
              <div 
                className="absolute -top-32 -left-32 w-96 h-96 rounded-full blur-[140px] pointer-events-none opacity-25 transition-all duration-700"
                style={{ backgroundColor: activeColor }}
              />
              <div 
                className="absolute -bottom-32 -right-32 w-96 h-96 rounded-full blur-[140px] pointer-events-none opacity-20 transition-all duration-700"
                style={{ backgroundColor: activeColor }}
              />

              {/* Autoplay Progress Countdown Bar */}
              {isAutoplay && !isHovered && totalSlides > 1 && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-white/[0.05] overflow-hidden z-20">
                  <motion.div 
                    key={`${currentIndex}-${selectedCategory}`}
                    initial={{ width: '0%' }}
                    animate={{ width: '100%' }}
                    transition={{ duration: 6, ease: 'linear' }}
                    className="h-full bg-gradient-to-r from-red-500 via-rose-500 to-amber-400"
                  />
                </div>
              )}

              {/* Two-Column Stage: Left = Poster Artwork, Right = Editorial Anatomy */}
              {currentPoster && (
                <div className="relative z-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* LEFT: POSTER ARTWORK SHOWCASE */}
                  <div className="lg:col-span-5 flex flex-col items-center">
                    <div className="relative w-full max-w-sm sm:max-w-md aspect-[4/5] rounded-[2rem] overflow-hidden bg-black/80 border border-white/[0.12] shadow-[0_20px_50px_rgba(0,0,0,0.8)] group">
                      
                      <AnimatePresence mode="wait" custom={direction}>
                        <motion.div
                          key={currentPoster.id}
                          custom={direction}
                          variants={slideVariants}
                          initial="enter"
                          animate="center"
                          exit="exit"
                          className="relative w-full h-full flex items-center justify-center cursor-pointer"
                          onClick={() => setActiveModalPoster(currentPoster)}
                        >
                          {!failedImages[currentPoster.id] && currentPoster.imageSrc ? (
                            <>
                              <Image
                                src={currentPoster.imageSrc}
                                alt={currentPoster.title}
                                fill
                                priority
                                sizes="(max-width: 768px) 100vw, 500px"
                                className="object-contain p-2 sm:p-3 transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                                onError={() => handleImageError(currentPoster.id)}
                              />

                              {/* Subtle glass overlay with quick lightbox button on hover */}
                              <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center backdrop-blur-[2px]">
                                <div className="px-5 py-2.5 rounded-full bg-white/20 border border-white/30 text-white font-mono text-xs font-bold flex items-center gap-2 backdrop-blur-md shadow-2xl hover:bg-white/30 transition-all">
                                  <Maximize2 className="w-4 h-4 text-red-400" />
                                  <span>INSPECT FULLSCREEN</span>
                                </div>
                              </div>
                            </>
                          ) : (
                            <div className="relative w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#1A0B10] via-[#10070A] to-[#0A0507]">
                              <div className="space-y-1">
                                <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 block">
                                  CONCEPT BLUEPRINT // {currentPoster.concept}
                                </span>
                                <div className="space-y-0.5">
                                  {currentPoster.headline.map((line, idx) => (
                                    <div 
                                      key={idx} 
                                      className="font-road-range text-2xl uppercase tracking-wider text-white"
                                    >
                                      {line}
                                    </div>
                                  ))}
                                </div>
                              </div>
                              <div className="p-3 rounded-xl bg-white/[0.04] border border-white/[0.08] text-center space-y-1">
                                <FileQuestion className="w-6 h-6 text-red-400 mx-auto" />
                                <span className="font-mono text-[11px] text-zinc-400 block">Digital Asset Render</span>
                              </div>
                            </div>
                          )}

                          {/* Authenticity Badge Ribbon */}
                          {currentPoster.isAuthentic && (
                            <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-gradient-to-r from-red-600 to-rose-600 text-white font-mono text-[10px] font-black uppercase tracking-wider shadow-lg shadow-red-950/60 flex items-center gap-1.5 border border-red-400/30">
                              <Sparkles className="w-3 h-3 text-amber-300" />
                              <span>AUTHENTIC WORK</span>
                            </div>
                          )}

                          {/* Ratio Badge */}
                          <div className="absolute top-4 right-4 z-10 px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-zinc-300 font-mono text-[10px] tracking-widest border border-white/10">
                            {currentPoster.specs?.ratio || '4:5'}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    <div className="mt-3 flex items-center gap-2 text-zinc-400 font-mono text-xs">
                      <span>Click artwork to inspect in ultra-zoom</span>
                      <Maximize2 className="w-3.5 h-3.5 text-red-400" />
                    </div>
                  </div>

                  {/* RIGHT: EDITORIAL ANATOMY & METADATA */}
                  <div className="lg:col-span-7 space-y-6">
                    
                    {/* Top Identity & Badge */}
                    <div className="space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <span 
                          className="px-3.5 py-1 rounded-full text-xs font-mono font-black uppercase tracking-widest bg-white/[0.04] border border-white/[0.1]"
                          style={{ color: currentPoster.highlightColor }}
                        >
                          {currentPoster.category}
                        </span>

                        {currentPoster.clientOrContext && (
                          <span className="px-3 py-1 rounded-full text-xs font-mono text-zinc-300 bg-white/[0.03] border border-white/[0.06]">
                            {currentPoster.clientOrContext}
                          </span>
                        )}

                        <span className="text-xs font-mono text-zinc-500 ml-auto">
                          SLIDE {String(currentIndex + 1).padStart(2, '0')} / {String(totalSlides).padStart(2, '0')}
                        </span>
                      </div>

                      <h3 className="font-road-range text-3xl sm:text-4xl lg:text-5xl uppercase tracking-tight text-white leading-tight">
                        {currentPoster.title}
                      </h3>

                      <p className="font-harry-p text-lg sm:text-xl text-[#D4AF37] tracking-wider font-semibold">
                        &ldquo;{currentPoster.concept}&rdquo;
                      </p>
                    </div>

                    {/* Headline Banner */}
                    <div className="p-4 rounded-2xl bg-white/[0.03] border border-white/[0.07] flex items-center gap-3">
                      <Palette className="w-5 h-5 text-red-400 shrink-0" />
                      <div className="font-mono text-xs text-zinc-200">
                        <span className="text-zinc-500 uppercase tracking-wider block text-[10px]">Headline Mantra:</span>
                        <span className="font-bold text-white tracking-wide">{currentPoster.headline.join(' • ')}</span>
                      </div>
                    </div>

                    {/* Detailed Narrative */}
                    <p className="text-sm sm:text-base text-zinc-300 font-light leading-relaxed">
                      {currentPoster.description}
                    </p>

                    {/* Key Details Matrix (if authentic with event/commercial info) */}
                    {currentPoster.keyDetails && currentPoster.keyDetails.length > 0 && (
                      <div className="space-y-2 pt-1">
                        <span className="text-[11px] font-mono uppercase tracking-widest text-zinc-400 font-bold block">
                          Project Highlights &amp; Specifics:
                        </span>
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                          {currentPoster.keyDetails.map((detail, dIdx) => (
                            <div 
                              key={dIdx} 
                              className="px-3.5 py-2 rounded-xl bg-white/[0.02] border border-white/[0.06] text-xs font-mono text-zinc-300 flex items-center gap-2"
                            >
                              <span className="w-1.5 h-1.5 rounded-full bg-red-400 shrink-0" />
                              <span className="truncate">{detail}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Specs Cards */}
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                      <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-0.5">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block">Aspect Ratio</span>
                        <span className="text-xs font-mono text-white font-bold block">{currentPoster.specs?.ratio || '4:5'}</span>
                      </div>
                      <div className="p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-0.5">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block">Design Medium</span>
                        <span className="text-xs font-mono text-white font-bold block truncate">{currentPoster.specs?.medium || 'Digital Art'}</span>
                      </div>
                      <div className="col-span-2 sm:col-span-1 p-3.5 rounded-2xl bg-white/[0.03] border border-white/[0.06] space-y-0.5">
                        <span className="text-[10px] font-mono text-zinc-500 uppercase block">Core Focus</span>
                        <span className="text-xs font-mono text-white font-bold block truncate">{currentPoster.specs?.focus || 'Visual Impact'}</span>
                      </div>
                    </div>

                    {/* Tags & Action Buttons */}
                    <div className="pt-2 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08]">
                      <div className="flex flex-wrap gap-1.5">
                        {currentPoster.tags.map((tag) => (
                          <span 
                            key={tag} 
                            className="px-2.5 py-1 rounded-md bg-white/[0.02] border border-white/[0.06] text-[10px] font-mono text-zinc-400"
                          >
                            #{tag}
                          </span>
                        ))}
                      </div>

                      <div className="flex items-center gap-3">
                        <button
                          onClick={() => setActiveModalPoster(currentPoster)}
                          className="px-5 py-2.5 rounded-full bg-gradient-to-r from-red-600 via-rose-600 to-red-700 text-white font-mono text-xs font-bold tracking-wider hover:from-red-500 hover:to-rose-500 shadow-lg shadow-red-950/50 flex items-center gap-2 cursor-pointer transition-all active:scale-95"
                        >
                          <Maximize2 className="w-3.5 h-3.5" />
                          <span>FULLSCREEN ZOOM</span>
                        </button>
                      </div>
                    </div>

                  </div>

                </div>
              )}

            </div>

            {/* CAROUSEL NAVIGATION BAR & CONTROLS */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 px-2">
              
              {/* Left: Autoplay Toggle & Timer Indicator */}
              <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                <button
                  onClick={() => setIsAutoplay(prev => !prev)}
                  className={`p-2.5 rounded-full border transition-all cursor-pointer ${
                    isAutoplay 
                      ? 'bg-red-500/10 border-red-500/30 text-red-400 hover:bg-red-500/20' 
                      : 'bg-white/5 border-white/10 text-zinc-400 hover:text-white'
                  }`}
                  aria-label={isAutoplay ? 'Pause slideshow' : 'Play slideshow'}
                  title={isAutoplay ? 'Pause slideshow (Space)' : 'Play slideshow (Space)'}
                >
                  {isAutoplay ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                </button>
                <span>{isAutoplay ? (isHovered ? 'PAUSED ON HOVER' : 'AUTOPLAY ACTIVE') : 'AUTOPLAY PAUSED'}</span>
              </div>

              {/* Center: Slide Indicators (Pills) */}
              <div className="flex items-center gap-2">
                {filteredPosters.map((p, idx) => (
                  <button
                    key={p.id}
                    onClick={() => handleSelectSlide(idx)}
                    className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                      currentIndex === idx 
                        ? 'w-8 bg-gradient-to-r from-red-500 to-rose-500 shadow-md shadow-red-500/50' 
                        : 'w-2 bg-white/20 hover:bg-white/40'
                    }`}
                    aria-label={`Jump to poster ${idx + 1}: ${p.title}`}
                  />
                ))}
              </div>

              {/* Right: Prev & Next Navigation Buttons */}
              <div className="flex items-center gap-2">
                <button
                  onClick={handlePrev}
                  className="p-3 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.1] text-white transition-all cursor-pointer active:scale-95 hover:border-red-500/40"
                  aria-label="Previous poster (Arrow Left)"
                  title="Previous poster (←)"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <span className="font-mono text-xs text-zinc-400 px-2">
                  {currentIndex + 1} / {totalSlides}
                </span>
                <button
                  onClick={handleNext}
                  className="p-3 rounded-full bg-white/[0.05] hover:bg-white/[0.12] border border-white/[0.1] text-white transition-all cursor-pointer active:scale-95 hover:border-red-500/40"
                  aria-label="Next poster (Arrow Right)"
                  title="Next poster (→)"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

            </div>

            {/* INTERACTIVE THUMBNAIL SCRUBBER STRIP */}
            <div className="space-y-3 pt-4 border-t border-white/[0.06]">
              <div className="flex items-center justify-between text-xs font-mono text-zinc-400 px-1">
                <span className="uppercase tracking-widest font-bold">Interactive Artwork Strip (Click to Preview)</span>
                <span>{totalSlides} Works Available</span>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3 sm:gap-4 overflow-x-auto pb-2">
                {filteredPosters.map((poster, idx) => {
                  const isActive = idx === currentIndex;
                  const isMissing = failedImages[poster.id] || !poster.imageSrc;

                  return (
                    <button
                      key={poster.id}
                      onClick={() => handleSelectSlide(idx)}
                      className={`group relative rounded-2xl overflow-hidden p-2 text-left transition-all duration-300 cursor-pointer flex flex-col justify-between ${
                        isActive
                          ? 'bg-gradient-to-br from-red-950/40 via-[#180A0E] to-black border-2 border-red-500 shadow-xl shadow-red-950/50 scale-[1.03]'
                          : 'bg-[#100B0E] border border-white/[0.08] hover:border-white/20 hover:bg-white/[0.03]'
                      }`}
                      aria-label={`Slide ${idx + 1}: ${poster.title}`}
                    >
                      {/* Mini Thumbnail */}
                      <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden bg-black/60 mb-2">
                        {!isMissing ? (
                          <Image
                            src={poster.imageSrc!}
                            alt={poster.title}
                            fill
                            sizes="120px"
                            className="object-contain p-1 group-hover:scale-105 transition-transform"
                            onError={() => handleImageError(poster.id)}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center p-2 text-center text-zinc-500">
                            <FileQuestion className="w-4 h-4 text-zinc-600 mb-1" />
                            <span className="text-[9px] font-mono">Concept</span>
                          </div>
                        )}

                        {poster.isAuthentic && (
                          <span className="absolute top-1 left-1 px-1.5 py-0.5 rounded-full bg-red-600 text-white font-mono text-[8px] font-bold">
                            REAL
                          </span>
                        )}
                      </div>

                      <div className="space-y-0.5 px-1">
                        <span 
                          className="font-mono text-[9px] font-black uppercase tracking-wider truncate block"
                          style={{ color: poster.highlightColor || '#EF4444' }}
                        >
                          {poster.category}
                        </span>
                        <h4 className="font-bold text-xs text-white uppercase truncate">
                          {poster.title}
                        </h4>
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

          </div>
        )}

        {/* ================================================== */}
        {/* GALLERY GRID VIEW (ALTERNATIVE VIEW) */}
        {/* ================================================== */}
        {viewMode === 'grid' && (
          <motion.div 
            layout
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8"
          >
            <AnimatePresence>
              {filteredPosters.map((poster: PosterItem) => {
                const isImageMissing = failedImages[poster.id] || !poster.imageSrc;

                return (
                  <motion.div
                    key={poster.id}
                    layout
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.96 }}
                    transition={{ duration: 0.3 }}
                    onClick={() => setActiveModalPoster(poster)}
                    className="group relative rounded-[2rem] bg-gradient-to-br from-[#140A0D] via-[#0E0709] to-[#0A0608] border border-white/[0.08] hover:border-red-500/50 p-6 flex flex-col justify-between overflow-hidden cursor-pointer shadow-xl transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl hover:shadow-red-950/40"
                    tabIndex={0}
                    role="button"
                    aria-label={`View poster: ${poster.title}`}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault();
                        setActiveModalPoster(poster);
                      }
                    }}
                  >
                    {/* Subtle Background Glow per Item */}
                    <div 
                      className="absolute -top-20 -right-20 w-44 h-44 rounded-full opacity-20 blur-3xl pointer-events-none transition-opacity group-hover:opacity-40"
                      style={{ backgroundColor: poster.highlightColor || '#EF4444' }}
                    />

                    {/* Top Bar: Category & Ratio */}
                    <div className="relative z-10 flex items-center justify-between pb-4 border-b border-white/[0.08]">
                      <div className="flex items-center gap-2">
                        <span 
                          className="font-mono text-xs font-black tracking-widest uppercase"
                          style={{ color: poster.highlightColor || '#EF4444' }}
                        >
                          {poster.category}
                        </span>
                        {poster.isAuthentic && (
                          <span className="px-2 py-0.5 rounded-full bg-red-600/20 text-red-300 font-mono text-[9px] font-bold border border-red-500/30">
                            LIVE
                          </span>
                        )}
                      </div>
                      <div className="flex items-center gap-2">
                        <span className="text-[10px] font-mono tracking-widest text-zinc-400 px-2 py-0.5 rounded-full bg-white/[0.04] border border-white/[0.06]">
                          {poster.specs?.ratio || '4:5'}
                        </span>
                        <Maximize2 className="w-3.5 h-3.5 text-zinc-400 group-hover:text-red-400 transition-colors" />
                      </div>
                    </div>

                    {/* Poster Visual Presentation Container */}
                    <div className="relative z-10 my-4 aspect-[4/5] w-full rounded-2xl overflow-hidden bg-black/60 border border-white/[0.05] flex items-center justify-center">
                      {!isImageMissing ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={poster.imageSrc!}
                            alt={poster.title}
                            fill
                            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                            className="object-contain p-2 group-hover:scale-[1.03] transition-transform duration-500"
                            onError={() => handleImageError(poster.id)}
                          />
                        </div>
                      ) : (
                        <div className="relative w-full h-full p-6 flex flex-col justify-between bg-gradient-to-br from-[#1A0B10] via-[#10070A] to-[#0A0507] text-left">
                          <div className="relative z-10 space-y-1">
                            <span className="font-mono text-[9px] uppercase tracking-widest text-zinc-400 block">
                              CONCEPT // {poster.concept}
                            </span>
                            <div className="space-y-0.5">
                              {poster.headline.map((line, idx) => (
                                <div 
                                  key={idx} 
                                  className="font-road-range text-xl sm:text-2xl uppercase tracking-wider leading-none text-white/90"
                                >
                                  {line}
                                </div>
                              ))}
                            </div>
                          </div>

                          <div className="relative z-10 space-y-2 pt-4 border-t border-white/[0.08]">
                            <div className="flex items-center gap-1.5 text-[10px] font-mono text-[#D4AF37]">
                              <Sparkles className="w-3 h-3" />
                              <span>{poster.specs?.medium || 'Digital Art'}</span>
                            </div>
                            <div className="px-2.5 py-1.5 rounded-lg bg-red-500/10 border border-red-500/25 flex items-center gap-2 text-[10px] font-mono text-red-300">
                              <FileQuestion className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">File: {poster.fileName}</span>
                            </div>
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Bottom Info: Title & Concept */}
                    <div className="relative z-10 pt-2 space-y-1.5">
                      <h3 className="font-black uppercase tracking-tight text-xl text-white group-hover:text-red-400 transition-colors">
                        {poster.title}
                      </h3>
                      <p className="text-xs text-zinc-300 font-light line-clamp-2 leading-relaxed">
                        {poster.description}
                      </p>
                    </div>

                    {/* Footer Tagline */}
                    <div className="relative z-10 pt-4 mt-3 border-t border-white/[0.06] flex items-center justify-between text-[10px] font-mono text-zinc-400">
                      <span>{poster.specs?.focus || 'Visual Focus'}</span>
                      <span className="text-red-400 font-bold group-hover:translate-x-1 transition-transform">
                        INSPECT FULLSCREEN ↗
                      </span>
                    </div>
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </motion.div>
        )}

      </div>

      {/* ================================================== */}
      {/* FULLSCREEN LIGHTBOX & HIGH-RES INSPECTION MODAL */}
      {/* ================================================== */}
      <AnimatePresence>
        {activeModalPoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex items-center justify-center p-3 sm:p-6"
            onClick={() => {
              setActiveModalPoster(null);
              setModalZoom(1);
            }}
            role="dialog"
            aria-modal="true"
            aria-label={activeModalPoster.title}
          >
            <motion.div 
              initial={{ scale: 0.95, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.95, opacity: 0 }}
              transition={{ duration: 0.2 }}
              className="relative max-w-5xl w-full max-h-[92vh] overflow-y-auto rounded-[2.5rem] bg-[#0E0A0E] border border-red-500/30 p-6 sm:p-8 shadow-2xl flex flex-col lg:flex-row gap-8"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Close Button */}
              <button
                onClick={() => {
                  setActiveModalPoster(null);
                  setModalZoom(1);
                }}
                className="absolute top-4 right-4 z-30 p-2.5 rounded-full bg-white/10 hover:bg-white/20 text-white transition-colors cursor-pointer"
                aria-label="Close poster preview (Esc)"
              >
                <X className="w-5 h-5" />
              </button>

              {/* POSTER IMAGE / ZOOM STAGE */}
              <div className="w-full lg:w-1/2 min-h-[400px] sm:min-h-[500px] rounded-2xl bg-black/90 border border-white/10 flex flex-col items-center justify-center overflow-hidden relative group">
                
                {/* Zoom Controls Bar */}
                <div className="absolute top-3 right-3 z-20 flex items-center gap-1.5 p-1 rounded-full bg-black/60 backdrop-blur-md border border-white/10 text-white">
                  <button
                    onClick={() => setModalZoom(prev => Math.min(prev + 0.25, 2.5))}
                    className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                    title="Zoom In"
                  >
                    <ZoomIn className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setModalZoom(prev => Math.max(prev - 0.25, 0.75))}
                    className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                    title="Zoom Out"
                  >
                    <ZoomOut className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => setModalZoom(1)}
                    className="p-1.5 rounded-full hover:bg-white/10 text-zinc-300 hover:text-white transition-colors"
                    title="Reset Zoom"
                  >
                    <RotateCcw className="w-4 h-4" />
                  </button>
                  <span className="font-mono text-[10px] px-2 text-zinc-400">
                    {Math.round(modalZoom * 100)}%
                  </span>
                </div>

                {!failedImages[activeModalPoster.id] && activeModalPoster.imageSrc ? (
                  <div className="relative w-full h-full min-h-[460px] flex items-center justify-center overflow-auto p-4">
                    <div 
                      className="relative w-full h-[480px] sm:h-[540px] transition-transform duration-200"
                      style={{ transform: `scale(${modalZoom})` }}
                    >
                      <Image
                        src={activeModalPoster.imageSrc}
                        alt={activeModalPoster.title}
                        fill
                        sizes="(max-width: 1024px) 100vw, 600px"
                        className="object-contain"
                        onError={() => handleImageError(activeModalPoster.id)}
                      />
                    </div>
                  </div>
                ) : (
                  <div className="p-8 text-center space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-red-500/10 border border-red-500/30 flex items-center justify-center text-red-400 mx-auto">
                      <FileQuestion className="w-8 h-8" />
                    </div>
                    <div className="space-y-1">
                      <div className="text-lg font-bold text-white uppercase">Asset Placeholder</div>
                      <p className="text-xs text-zinc-400 max-w-xs mx-auto">
                        This poster design is ready. Place the actual image in <code className="text-red-300 font-mono">public/assets/posters/{activeModalPoster.fileName}</code> to display it here.
                      </p>
                    </div>
                  </div>
                )}

                {/* Lightbox Prev / Next Overlay Buttons */}
                <button
                  onClick={() => {
                    const curIdx = filteredPosters.findIndex(p => p.id === activeModalPoster.id);
                    const prevIdx = curIdx > 0 ? curIdx - 1 : filteredPosters.length - 1;
                    setActiveModalPoster(filteredPosters[prevIdx]);
                    setModalZoom(1);
                  }}
                  className="absolute left-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 text-white transition-all opacity-80 hover:opacity-100"
                  aria-label="Previous artwork"
                >
                  <ChevronLeft className="w-5 h-5" />
                </button>
                <button
                  onClick={() => {
                    const curIdx = filteredPosters.findIndex(p => p.id === activeModalPoster.id);
                    const nextIdx = (curIdx + 1) % filteredPosters.length;
                    setActiveModalPoster(filteredPosters[nextIdx]);
                    setModalZoom(1);
                  }}
                  className="absolute right-3 top-1/2 -translate-y-1/2 p-2.5 rounded-full bg-black/60 hover:bg-black/80 border border-white/10 text-white transition-all opacity-80 hover:opacity-100"
                  aria-label="Next artwork"
                >
                  <ChevronRight className="w-5 h-5" />
                </button>
              </div>

              {/* DETAILED POSTER INFORMATION & CURATION */}
              <div className="w-full lg:w-1/2 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  
                  <div className="flex flex-wrap items-center gap-2">
                    <span 
                      className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-white/5 border border-white/10"
                      style={{ color: activeModalPoster.highlightColor }}
                    >
                      {activeModalPoster.category}
                    </span>
                    {activeModalPoster.isAuthentic && (
                      <span className="px-3 py-1 rounded-full text-xs font-mono font-bold uppercase tracking-wider bg-red-600/20 text-red-300 border border-red-500/30 flex items-center gap-1.5">
                        <Sparkles className="w-3 h-3 text-amber-300" />
                        AUTHENTIC ASSET
                      </span>
                    )}
                    <span className="text-xs font-mono text-zinc-400 ml-auto">
                      Ratio: {activeModalPoster.specs?.ratio || '4:5'}
                    </span>
                  </div>

                  <h3 className="text-2xl sm:text-3xl font-black uppercase text-white tracking-tight leading-tight">
                    {activeModalPoster.title}
                  </h3>

                  <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-[#D4AF37]">
                    <span className="text-zinc-500 uppercase block text-[10px]">Concept Rationale:</span>
                    <span className="font-semibold text-white">{activeModalPoster.concept}</span>
                  </div>

                  <p className="text-sm text-zinc-300 leading-relaxed font-light">
                    {activeModalPoster.description}
                  </p>

                  {/* Highlights / Event specifics */}
                  {activeModalPoster.keyDetails && (
                    <div className="space-y-1.5 pt-1">
                      <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-wider font-bold block">
                        Verified Artwork Specifications:
                      </span>
                      <div className="space-y-1">
                        {activeModalPoster.keyDetails.map((k, idx) => (
                          <div key={idx} className="text-xs font-mono text-zinc-300 flex items-center gap-2">
                            <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                            <span>{k}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {/* Specs Matrix */}
                  <div className="grid grid-cols-2 gap-3 pt-2">
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-0.5">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">Medium</span>
                      <span className="text-xs font-mono text-white font-semibold block">{activeModalPoster.specs?.medium || 'Digital Art'}</span>
                    </div>
                    <div className="p-3 rounded-xl bg-white/[0.03] border border-white/[0.06] space-y-0.5">
                      <span className="text-[10px] font-mono text-zinc-500 uppercase block">Focus</span>
                      <span className="text-xs font-mono text-white font-semibold block">{activeModalPoster.specs?.focus || 'Visual Impact'}</span>
                    </div>
                  </div>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5 pt-2">
                    {activeModalPoster.tags.map(t => (
                      <span key={t} className="px-2.5 py-1 rounded-md bg-white/[0.02] border border-white/[0.06] text-[10px] font-mono text-zinc-400">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Lightbox Footer Navigation */}
                <div className="pt-4 border-t border-white/10 flex items-center justify-between text-xs font-mono text-zinc-500">
                  <span>Press <kbd className="px-1.5 py-0.5 rounded bg-white/10 text-zinc-300">ESC</kbd> or click outside to close</span>
                  <button
                    onClick={() => {
                      setActiveModalPoster(null);
                      setModalZoom(1);
                    }}
                    className="text-red-400 hover:text-red-300 transition-colors font-bold cursor-pointer"
                  >
                    CLOSE PREVIEW
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

    </section>
  );
};
