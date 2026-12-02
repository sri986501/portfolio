'use client';

import React from 'react';
import { CreativeHeroSection } from './CreativeHeroSection';
import { EditorialExpandingGallery } from './EditorialExpandingGallery';
import { CreativeAboutPersonality } from './CreativeAboutPersonality';
import { CreativeSkillsSection } from './CreativeSkillsSection';
import { CreativePosterShowcase } from './CreativePosterShowcase';
import { CreativeUiUxSection } from './CreativeUiUxSection';
import { CreativeGamingSection } from './CreativeGamingSection';
import { CreativeVisionEdge } from './CreativeVisionEdge';
import { CreativeSectionDivider } from './CreativeSectionDivider';

interface CreativePortfolioViewProps {
  onSwitchToTech: () => void;
}

export const CreativePortfolioView: React.FC<CreativePortfolioViewProps> = ({ onSwitchToTech }) => {
  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="w-full relative selection:bg-red-600 selection:text-white bg-[#0A070B] text-slate-100 font-nontech-body">
      {/* 01 — Hero Section with Distressed Brush Typography, Atmospheric Crimson Texture & Authentic Portrait */}
      <CreativeHeroSection 
        onExploreClick={() => scrollToSection('editorial-gallery')}
        onSwitchToTech={onSwitchToTech}
      />

      {/* Signature Crimson Editorial Expanding Gallery */}
      <EditorialExpandingGallery 
        onSwitchToTech={onSwitchToTech}
      />

      {/* Subtle Ink Wash Transition */}
      <CreativeSectionDivider />

      {/* 02 — About Me & 6 Core Operating Personality Traits */}
      <CreativeAboutPersonality />

      {/* 03 — Creative & Visual Skills Cards */}
      <CreativeSkillsSection />

      {/* Subtle Ink Wash Transition */}
      <CreativeSectionDivider flip />

      {/* 04 — Poster & Visual Design Showcase (Authentic Gallery with Lightbox & Graceful Fallbacks) */}
      <CreativePosterShowcase />

      {/* 05 — UI/UX Principles & Visual Composition Showcase */}
      <CreativeUiUxSection />

      {/* 06 — Strategic Gaming Cockpit HUD (5 Cognitive Disciplines) */}
      <CreativeGamingSection />

      {/* Subtle Ink Wash Transition */}
      <CreativeSectionDivider />

      {/* 07 — Personal Interests, Growth Roadmap, Career Vision & Verified Contact Links */}
      <CreativeVisionEdge 
        onSwitchToTech={onSwitchToTech}
      />
    </div>
  );
};
