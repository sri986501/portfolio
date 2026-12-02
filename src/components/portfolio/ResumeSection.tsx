'use client';

import React, { useState, useEffect, useRef } from 'react';
import Image from 'next/image';
import { 
  FileText, 
  ZoomIn, 
  ZoomOut, 
  RotateCcw, 
  Maximize2, 
  Minimize2, 
  ChevronLeft, 
  ChevronRight, 
  ShieldAlert, 
  Lock, 
  CheckCircle2, 
  GraduationCap, 
  Briefcase, 
  Code2, 
  Award, 
  Mail, 
  Phone, 
  MapPin, 
  Github, 
  Linkedin,
  Layers,
  Sparkles,
  Info
} from 'lucide-react';

export const ResumeSection: React.FC = () => {
  // Zoom level in percentage: 80%, 100%, 125%, 150%
  const [zoom, setZoom] = useState<number>(100);
  const [currentPage, setCurrentPage] = useState<number>(1);
  const [viewMode, setViewMode] = useState<'continuous' | 'single'>('continuous');
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [securityNotice, setSecurityNotice] = useState<string | null>(null);
  const toastTimeoutRef = useRef<NodeJS.Timeout | null>(null);
  const viewerContainerRef = useRef<HTMLDivElement>(null);

  const totalPages = 2;

  // Show a non-intrusive security toast when a prohibited action is attempted
  const triggerSecurityNotice = (reason: string) => {
    if (toastTimeoutRef.current) clearTimeout(toastTimeoutRef.current);
    setSecurityNotice(reason);
    toastTimeoutRef.current = setTimeout(() => {
      setSecurityNotice(null);
    }, 3200);
  };

  // Keyboard shortcut deterrents (Ctrl+S, Ctrl+P, Cmd+S, Cmd+P, PrintScreen)
  const handleKeyDown = React.useCallback((e: React.KeyboardEvent | KeyboardEvent) => {
    const isCtrlOrCmd = e.ctrlKey || e.metaKey;

    if (isCtrlOrCmd && (e.key === 's' || e.key === 'S')) {
      e.preventDefault();
      triggerSecurityNotice('Document Protected: Saving is restricted in view-only mode.');
      return;
    }

    if (isCtrlOrCmd && (e.key === 'p' || e.key === 'P')) {
      e.preventDefault();
      triggerSecurityNotice('Document Protected: Printing is disabled in view-only mode.');
      return;
    }

    if (e.key === 'PrintScreen') {
      triggerSecurityNotice('Notice: This official resume is protected in view-only mode.');
    }

    if (e.key === 'Escape' && isFullscreen) {
      setIsFullscreen(false);
    }
  }, [isFullscreen]);

  // Attach global keyboard listener when fullscreen is active
  useEffect(() => {
    if (isFullscreen) {
      window.addEventListener('keydown', handleKeyDown);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [isFullscreen, handleKeyDown]);

  const handleZoomIn = () => {
    setZoom((prev) => Math.min(prev + 20, 160));
  };

  const handleZoomOut = () => {
    setZoom((prev) => Math.max(prev - 20, 70));
  };

  const handleResetZoom = () => {
    setZoom(100);
  };

  return (
    <section 
      id="resume" 
      aria-label="Curriculum Vitae & Resume Section"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Background ambient lighting */}
      <div className="absolute top-0 right-1/4 w-96 h-96 rounded-full bg-violet-600/[0.04] blur-[140px] pointer-events-none" />
      <div className="absolute bottom-0 left-1/4 w-96 h-96 rounded-full bg-purple-600/[0.03] blur-[140px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-10">
        
        {/* ==================================================================== */}
        {/* SECTION HEADER                                                       */}
        {/* ==================================================================== */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-2">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-violet-400 font-semibold px-3 py-1 rounded-full bg-violet-500/10 border border-violet-500/20">
              <Lock className="w-3.5 h-3.5 text-violet-400" />
              <span>Official Curriculum Vitae • View Only</span>
            </div>
            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight">
              Curriculum Vitae &amp; Credentials
            </h2>
            <p className="text-sm text-zinc-400 max-w-2xl leading-relaxed">
              Official document view for <strong className="text-zinc-200">Sriprabanchan V</strong> (B.Tech AI &amp; Data Science • CGPA: 8.43). 
              Rendered directly inside the website with view-only protection and zoom controls.
            </p>
          </div>

          {/* Confidentiality & Protection Status Pill */}
          <div className="flex items-center gap-2.5 px-4 py-2 rounded-2xl bg-violet-950/40 border border-violet-500/30 text-violet-300 text-xs font-mono backdrop-blur-md self-start md:self-auto shrink-0 shadow-sm">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>CONFIDENTIAL • VERIFIED 2026</span>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* EMBEDDED RESUME VIEWER COMPONENT                                     */}
        {/* ==================================================================== */}
        <div 
          ref={viewerContainerRef}
          tabIndex={0}
          onKeyDown={handleKeyDown}
          onContextMenu={(e) => {
            e.preventDefault();
            triggerSecurityNotice('Right-click context menu is disabled within the protected resume viewer.');
          }}
          className={`relative rounded-3xl bg-[#0d0916] border border-violet-500/25 shadow-[0_20px_60px_rgba(0,0,0,0.85)] flex flex-col overflow-hidden transition-all duration-300 select-none ${
            isFullscreen ? 'fixed inset-4 sm:inset-8 z-50 max-w-none m-0 shadow-[0_0_80px_rgba(0,0,0,0.95)] border-violet-500/40' : 'w-full'
          }`}
          style={{
            userSelect: 'none',
            WebkitUserSelect: 'none',
            outline: 'none'
          }}
        >
          {/* Security Notice Toast Notification */}
          {securityNotice && (
            <div className="absolute top-16 left-1/2 -translate-x-1/2 z-50 px-5 py-2.5 rounded-full bg-black/90 border border-amber-500/40 text-amber-200 text-xs font-mono shadow-2xl backdrop-blur-xl flex items-center gap-2.5 animate-in fade-in zoom-in-95 duration-200">
              <ShieldAlert className="w-4 h-4 text-amber-400 shrink-0" />
              <span>{securityNotice}</span>
            </div>
          )}

          {/* ------------------------------------------------------------------ */}
          {/* VIEWER CONTROL BAR (VIOLET TECHNICAL THEME — NO DOWNLOAD BUTTON)     */}
          {/* ------------------------------------------------------------------ */}
          <div className="px-4 sm:px-6 py-3.5 bg-[#120c1f] border-b border-violet-500/20 flex flex-wrap items-center justify-between gap-4 shrink-0">
            
            {/* Document Info Badge */}
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-8 h-8 rounded-lg bg-violet-600/20 border border-violet-500/30 flex items-center justify-center shrink-0">
                <FileText className="w-4 h-4 text-violet-300" />
              </div>
              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-bold text-white truncate">
                    Sriprabanchan_V_Resume.pdf
                  </span>
                  <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-violet-500/15 text-violet-300 border border-violet-500/25 hidden sm:inline">
                    View Only
                  </span>
                </div>
                <span className="text-[11px] font-mono text-zinc-400 block truncate">
                  2 Pages • Official Curriculum Vitae • Verified
                </span>
              </div>
            </div>

            {/* Viewer Controls: Zoom, Page Mode & Fullscreen */}
            <div className="flex items-center gap-2 sm:gap-3 flex-wrap">
              
              {/* Page Navigator */}
              <div className="flex items-center bg-black/40 rounded-xl border border-white/10 p-0.5 text-xs font-mono">
                <button
                  onClick={() => {
                    if (currentPage > 1) setCurrentPage(currentPage - 1);
                  }}
                  disabled={currentPage <= 1}
                  className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent text-zinc-300 transition-colors cursor-pointer"
                  title="Previous Page"
                  aria-label="Previous Page"
                >
                  <ChevronLeft className="w-3.5 h-3.5" />
                </button>
                <span className="px-2.5 text-zinc-200 text-[11px]">
                  {viewMode === 'continuous' ? 'All Pages (1–2)' : `Page ${currentPage} of ${totalPages}`}
                </span>
                <button
                  onClick={() => {
                    if (currentPage < totalPages) setCurrentPage(currentPage + 1);
                  }}
                  disabled={currentPage >= totalPages}
                  className="p-1.5 rounded-lg hover:bg-white/10 disabled:opacity-30 disabled:hover:bg-transparent text-zinc-300 transition-colors cursor-pointer"
                  title="Next Page"
                  aria-label="Next Page"
                >
                  <ChevronRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* View Mode Toggle: Continuous vs Single */}
              <button
                onClick={() => setViewMode(prev => prev === 'continuous' ? 'single' : 'continuous')}
                className="hidden md:flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-black/40 hover:bg-white/10 border border-white/10 text-zinc-300 text-xs font-mono transition-colors cursor-pointer"
                title="Toggle View Mode"
              >
                <Layers className="w-3.5 h-3.5 text-violet-400" />
                <span>{viewMode === 'continuous' ? 'Continuous' : 'Single'}</span>
              </button>

              {/* Zoom Controls */}
              <div className="flex items-center bg-black/40 rounded-xl border border-white/10 p-0.5 text-xs font-mono">
                <button
                  onClick={handleZoomOut}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 transition-colors cursor-pointer"
                  title="Zoom Out"
                  aria-label="Zoom Out"
                >
                  <ZoomOut className="w-3.5 h-3.5" />
                </button>
                <button 
                  onClick={handleResetZoom}
                  className="px-2 text-[11px] text-zinc-200 hover:text-violet-300 transition-colors cursor-pointer"
                  title="Reset Zoom to 100%"
                >
                  {zoom}%
                </button>
                <button
                  onClick={handleZoomIn}
                  className="p-1.5 rounded-lg hover:bg-white/10 text-zinc-300 transition-colors cursor-pointer"
                  title="Zoom In"
                  aria-label="Zoom In"
                >
                  <ZoomIn className="w-3.5 h-3.5" />
                </button>
              </div>

              {/* Fullscreen / Theater Toggle */}
              <button
                onClick={() => setIsFullscreen(prev => !prev)}
                className="p-2 rounded-xl bg-black/40 hover:bg-violet-900/40 border border-violet-500/30 text-violet-300 hover:text-white transition-all cursor-pointer"
                title={isFullscreen ? 'Exit Fullscreen' : 'Expand Fullscreen'}
                aria-label={isFullscreen ? 'Exit Fullscreen' : 'Expand Fullscreen'}
              >
                {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* ------------------------------------------------------------------ */}
          {/* DOCUMENT VIEWPORT & SCROLL AREA                                    */}
          {/* ------------------------------------------------------------------ */}
          <div 
            className={`w-full overflow-auto bg-[#0a0711] p-4 sm:p-8 flex flex-col items-center gap-8 ${
              isFullscreen ? 'flex-1 min-h-[70vh]' : 'max-h-[78vh] min-h-[500px]'
            }`}
            style={{
              scrollBehavior: 'smooth'
            }}
          >
            {/* Notice Banner */}
            <div className="w-full max-w-[850px] flex items-center justify-between text-[11px] font-mono text-zinc-400 px-2">
              <span className="flex items-center gap-1.5">
                <Lock className="w-3 h-3 text-violet-400" />
                <span>Protected Document View • Sriprabanchan V</span>
              </span>
              <span className="hidden sm:inline text-zinc-500">
                Double-click or use toolbar to zoom
              </span>
            </div>

            {/* PAGE 1 */}
            {(viewMode === 'continuous' || currentPage === 1) && (
              <div 
                className="relative rounded-lg shadow-[0_15px_40px_rgba(0,0,0,0.7)] border border-white/10 overflow-hidden bg-white transition-transform duration-200 ease-out origin-top shrink-0"
                style={{
                  width: `${zoom}%`,
                  maxWidth: `${Math.round(850 * (zoom / 100))}px`,
                  minWidth: '280px',
                  aspectRatio: '1836 / 2376'
                }}
              >
                {/* Authentic Page Image */}
                <Image
                  src="/assets/resume/page-1.webp"
                  alt="Sriprabanchan V Curriculum Vitae — Page 1"
                  width={1836}
                  height={2376}
                  priority
                  className="w-full h-auto select-none pointer-events-none block"
                  draggable={false}
                />

                {/* Protective Shield Layer against dragging & selection */}
                <div 
                  className="absolute inset-0 pointer-events-auto bg-transparent"
                  onContextMenu={(e) => {
                    e.preventDefault();
                    triggerSecurityNotice('Right-click context menu is disabled within the protected resume viewer.');
                  }}
                  onDragStart={(e) => e.preventDefault()}
                  title="Sriprabanchan V Resume (View Only)"
                />

                {/* Subtle Translucent Diagonal Security Watermark */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-[0.035] select-none">
                  <span className="text-black font-mono font-black text-4xl sm:text-6xl -rotate-45 tracking-widest whitespace-nowrap">
                    SRIPRABANCHAN V • VIEW ONLY
                  </span>
                </div>
              </div>
            )}

            {/* PAGE 2 */}
            {(viewMode === 'continuous' || currentPage === 2) && (
              <div 
                className="relative rounded-lg shadow-[0_15px_40px_rgba(0,0,0,0.7)] border border-white/10 overflow-hidden bg-white transition-transform duration-200 ease-out origin-top shrink-0"
                style={{
                  width: `${zoom}%`,
                  maxWidth: `${Math.round(850 * (zoom / 100))}px`,
                  minWidth: '280px',
                  aspectRatio: '1836 / 2376'
                }}
              >
                {/* Authentic Page Image */}
                <Image
                  src="/assets/resume/page-2.webp"
                  alt="Sriprabanchan V Curriculum Vitae — Page 2"
                  width={1836}
                  height={2376}
                  className="w-full h-auto select-none pointer-events-none block"
                  draggable={false}
                />

                {/* Protective Shield Layer against dragging & selection */}
                <div 
                  className="absolute inset-0 pointer-events-auto bg-transparent"
                  onContextMenu={(e) => {
                    e.preventDefault();
                    triggerSecurityNotice('Right-click context menu is disabled within the protected resume viewer.');
                  }}
                  onDragStart={(e) => e.preventDefault()}
                  title="Sriprabanchan V Resume (View Only)"
                />

                {/* Subtle Translucent Diagonal Security Watermark */}
                <div className="absolute inset-0 pointer-events-none flex items-center justify-center overflow-hidden opacity-[0.035] select-none">
                  <span className="text-black font-mono font-black text-4xl sm:text-6xl -rotate-45 tracking-widest whitespace-nowrap">
                    SRIPRABANCHAN V • VIEW ONLY
                  </span>
                </div>
              </div>
            )}

            {/* Bottom Document Status */}
            <div className="w-full max-w-[850px] py-4 text-center font-mono text-[11px] text-zinc-500 border-t border-white/[0.05]">
              End of Verified Document • Page 2 of 2 • Sriprabanchan V
            </div>
          </div>

          {/* ------------------------------------------------------------------ */}
          {/* VIEWER FOOTER NOTE                                                 */}
          {/* ------------------------------------------------------------------ */}
          <div className="px-6 py-2.5 bg-[#0f0a1a] border-t border-violet-500/20 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] font-mono text-zinc-400">
            <div className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-violet-400 shrink-0" />
              <span>For recruitment inquiries, verify directly via verified contact channels below.</span>
            </div>
            <div className="flex items-center gap-4 text-zinc-400">
              <span className="text-emerald-400 font-semibold">● Open to Roles 2026</span>
              <span>Coimbatore, India</span>
            </div>
          </div>
        </div>

        {/* ==================================================================== */}
        {/* VERIFIED SUMMARY BLOCKS & DIRECT CHANNELS                            */}
        {/* ==================================================================== */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-2">
          
          {/* Block 1: Profile & Target */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] space-y-3">
            <div className="flex items-center gap-2 text-violet-400 font-mono text-xs font-bold uppercase tracking-wider">
              <Briefcase className="w-4 h-4" />
              <span>Profile &amp; Internship</span>
            </div>
            <h3 className="text-base font-bold text-white">
              Full Stack Python Developer Intern
            </h3>
            <p className="text-xs font-mono text-violet-300">
              06/2025 – 09/2025 • Coimbatore, India
            </p>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Built and shipped full-stack web features using Python (Django/Flask), REST APIs, and MySQL. 
              Implemented backend logic and automated scripts with efficient, object-oriented Python/C++.
            </p>
          </div>

          {/* Block 2: Academic Foundation */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] space-y-3">
            <div className="flex items-center gap-2 text-emerald-400 font-mono text-xs font-bold uppercase tracking-wider">
              <GraduationCap className="w-4 h-4" />
              <span>Education &amp; Degree</span>
            </div>
            <h3 className="text-base font-bold text-white">
              B.Tech – Artificial Intelligence and Data Science
            </h3>
            <p className="text-xs font-mono text-emerald-400 font-bold">
              CGPA: 8.43 • Expected 01/2028
            </p>
            <p className="text-xs text-zinc-300 leading-relaxed">
              Kalaignar Karunanidhi Institute of Technology, Coimbatore. 
              Rigorous curriculum spanning algorithms, data structures, machine learning, and software architecture.
            </p>
          </div>

          {/* Block 3: Direct Official Channels */}
          <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/[0.07] space-y-3">
            <div className="flex items-center gap-2 text-sky-400 font-mono text-xs font-bold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4" />
              <span>Verified Direct Contacts</span>
            </div>
            <div className="space-y-2 pt-1 font-mono text-xs">
              <a 
                href="mailto:kit28.24bad163@gmail.com" 
                className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-violet-400 shrink-0" />
                <span className="truncate">kit28.24bad163@gmail.com</span>
              </a>
              <a 
                href="tel:+916381168356" 
                className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
                <span>+91 6381168356</span>
              </a>
              <a 
                href="https://github.com/sri986501" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
              >
                <Github className="w-3.5 h-3.5 text-zinc-300 shrink-0" />
                <span>github.com/sri986501</span>
              </a>
              <a 
                href="https://linkedin.com/in/sriprabanchan-vetriyazhagan" 
                target="_blank" 
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-zinc-300 hover:text-white transition-colors"
              >
                <Linkedin className="w-3.5 h-3.5 text-sky-400 shrink-0" />
                <span className="truncate">sriprabanchan-vetriyazhagan</span>
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
