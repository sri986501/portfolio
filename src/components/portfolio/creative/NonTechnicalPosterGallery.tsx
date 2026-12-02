'use client';

import React from 'react';
import Image from 'next/image';
import { Image as ImageIcon } from 'lucide-react';
import { NON_TECHNICAL_DATA } from '@/lib/data/nonTechnicalPortfolioData';

export const NonTechnicalPosterGallery: React.FC = () => {
  const { quote, emptyStateMessage, posters } = NON_TECHNICAL_DATA.posterDesign;
  const hasPosters = posters && posters.length > 0;

  return (
    <section 
      id="nontech-design" 
      aria-label="Poster and Visual Design"
      className="py-14 sm:py-18 bg-[#0A0A0D] text-white relative overflow-hidden border-t border-white/[0.06]"
    >
      <div className="absolute top-1/3 right-1/4 w-[600px] h-[600px] bg-red-600/[0.035] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-8 lg:px-14 space-y-10 sm:space-y-12 relative z-10">
        
        {/* Header */}
        <div className="space-y-3 max-w-3xl">
          <div className="flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-500" />
            <span className="font-mono text-xs text-red-400 uppercase tracking-[0.25em] font-bold">
              {NON_TECHNICAL_DATA.posterDesign.eyebrow}
            </span>
          </div>

          <h2 className="font-nontech-heading text-4xl sm:text-5xl lg:text-6xl font-black uppercase tracking-tight text-white leading-[0.95]">
            {NON_TECHNICAL_DATA.posterDesign.sectionTitle}
          </h2>

          <p className="font-nontech-body text-base sm:text-lg text-zinc-200 font-light leading-relaxed">
            {quote}
          </p>
        </div>

        {/* Poster Showcase / Clean Verified State */}
        {hasPosters ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {posters.map((poster) => (
              <div 
                key={poster.id}
                className="rounded-[2rem] bg-[#0E0B0E] border border-white/[0.08] hover:border-red-500/40 transition-all overflow-hidden p-6 space-y-4"
              >
                <div className="relative aspect-[4/5] rounded-xl overflow-hidden bg-black/40">
                  <Image 
                    src={poster.imageSrc} 
                    alt={poster.title} 
                    fill 
                    className="object-contain p-2" 
                  />
                </div>
                <div className="flex items-center justify-between">
                  <h3 className="font-nontech-heading text-base font-bold text-white uppercase">
                    {poster.title}
                  </h3>
                  <span className="text-[10px] font-mono text-zinc-400 uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-white/[0.04]">
                    {poster.category}
                  </span>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="p-8 sm:p-12 rounded-[2rem] bg-gradient-to-br from-[#12090C] via-[#0E080A] to-[#0A0A0D] border border-red-500/20 shadow-2xl space-y-5 text-center max-w-4xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-red-500/10 border border-red-500/25 flex items-center justify-center text-red-400 mx-auto shadow-[0_0_25px_rgba(239,68,68,0.2)]">
              <ImageIcon className="w-7 h-7" />
            </div>

            <div className="space-y-1.5 max-w-xl mx-auto">
              <h3 className="font-nontech-heading text-xl sm:text-2xl font-bold uppercase text-white tracking-wide">
                Visual Poster Collection
              </h3>
              <p className="font-nontech-body text-xs sm:text-sm text-zinc-300 font-light leading-relaxed">
                {emptyStateMessage}
              </p>
            </div>

            <div className="pt-2 flex flex-wrap items-center justify-center gap-2.5 font-mono text-[11px] text-zinc-400">
              <span className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08]">
                Format: 4:5 / 1:1 / 16:9
              </span>
              <span className="px-3 py-1 rounded-full bg-white/[0.03] border border-white/[0.08]">
                Canva &amp; Vector Artwork
              </span>
              <span className="px-3 py-1 rounded-full bg-red-500/10 text-red-300 border border-red-500/20">
                Ready to Display
              </span>
            </div>
          </div>
        )}

      </div>
    </section>
  );
};
