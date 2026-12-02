'use client';

import React, { useState, useEffect } from 'react';
import { PortfolioNav } from '@/components/portfolio/PortfolioNav';
import { HeroSection } from '@/components/portfolio/HeroSection';
import { ManifestoSection } from '@/components/portfolio/ManifestoSection';
import { AboutSection } from '@/components/portfolio/AboutSection';
import { EducationSection } from '@/components/portfolio/EducationSection';
import { SkillsEcosystem } from '@/components/portfolio/SkillsEcosystem';
import { ProjectsGallery } from '@/components/portfolio/ProjectsGallery';
import { CompetitiveSection } from '@/components/portfolio/CompetitiveSection';
import { AchievementsSection } from '@/components/portfolio/AchievementsSection';
import { CertificationsSection } from '@/components/portfolio/CertificationsSection';
import { ExperienceSection } from '@/components/portfolio/ExperienceSection';
import { ResumeSection } from '@/components/portfolio/ResumeSection';
import { ContactSection } from '@/components/portfolio/ContactSection';
import { TechnicalActivitiesSection } from '@/components/portfolio/TechnicalActivitiesSection';
import { TechnicalCollaborationSection } from '@/components/portfolio/TechnicalCollaborationSection';
import { TechnicalCoordinatorSection } from '@/components/portfolio/TechnicalCoordinatorSection';
import { TechnicalCommunitySection } from '@/components/portfolio/TechnicalCommunitySection';
import { TechnicalJourneySection } from '@/components/portfolio/TechnicalJourneySection';
import { PortfolioFooter } from '@/components/portfolio/PortfolioFooter';
import { TerminalDrawer } from '@/components/layout/TerminalDrawer';
import { CreativePortfolioView } from '@/components/portfolio/creative/CreativePortfolioView';
import { usePortfolioMode, PortfolioMode } from '@/lib/store/usePortfolioMode';

export default function SriprabanchanPortfolioPage() {
  const [isTerminalOpen, setIsTerminalOpen] = useState(false);
  const [mounted, setMounted] = useState(false);
  const { mode: storeMode, setMode: setStoreMode } = usePortfolioMode();
  const [mode, setModeState] = useState<PortfolioMode>('technical');

  useEffect(() => {
    setMounted(true);
    let initialMode: PortfolioMode = 'technical';
    try {
      const direct = window.localStorage.getItem('portfolio-mode-direct');
      if (direct === 'non-technical') initialMode = 'non-technical';
    } catch (_) {}
    if (storeMode === 'non-technical') {
      initialMode = 'non-technical';
    }
    setModeState(initialMode);
  }, [storeMode]);

  const handleModeChange = (newMode: PortfolioMode) => {
    setModeState(newMode);
    setStoreMode(newMode);
    if (typeof window !== 'undefined') {
      window.scrollTo({ top: 0, behavior: 'instant' });
    }
  };

  // Global Keyboard shortcut: Ctrl + ` for Terminal
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.ctrlKey && e.key === '`') {
        e.preventDefault();
        setIsTerminalOpen(prev => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const activeMode: PortfolioMode = mounted ? mode : 'technical';
  const isTech = activeMode === 'technical';

  return (
    <div className={`min-h-screen relative overflow-x-hidden transition-colors duration-300 ${
      isTech 
        ? 'bg-[#090A0C] text-[#f5f5f5] selection:bg-[#A77CF2] selection:text-black font-sans' 
        : 'bg-[#0A0A0D] text-slate-100 selection:bg-red-600 selection:text-white font-nontech-body'
    }`}>
      
      {/* 2. Floating Centered Navigation Pill with Mode Switch */}
      <PortfolioNav 
        currentMode={activeMode}
        onModeChange={handleModeChange}
        onOpenTerminal={() => setIsTerminalOpen(true)}
      />

      {/* Main Editorial Portfolio Flow: Smooth Mode Transition */}
      <main className="relative z-10">
        {activeMode === 'technical' ? (
          <div key="technical-mode">
            {/* 3 & 4. Hero Section with Large Purple Background & Subtle Motion */}
            <HeroSection 
              onOpenTerminal={() => setIsTerminalOpen(true)}
            />

            {/* 5. Manifesto Section: Visual Breathing Space with Lavender Accents */}
            <ManifestoSection />

            {/* 6. About Section: Two-Column Editorial Layout */}
            <AboutSection />

            {/* 6.1 Academic Foundation */}
            <EducationSection />

            {/* 7. Skills: Elegant Editorial Cards */}
            <SkillsEcosystem />

            {/* 8 & 9. Projects: 03 — SELECTED WORK (One Project Per Visual Block) */}
            <ProjectsGallery />

            {/* 9.1 Competitive Programming & Algorithmic Rigor */}
            <CompetitiveSection />

            {/* Hackathons & Technical Event Participation */}
            <TechnicalActivitiesSection />

            {/* Engineering Collaboration & Teamwork */}
            <TechnicalCollaborationSection />

            {/* Coordinator & Leadership Experience */}
            <TechnicalCoordinatorSection />

            {/* ICPC Ambassador & Technical Community */}
            <TechnicalCommunitySection />

            {/* My Technical Journey: Authentic Stages */}
            <TechnicalJourneySection />

            {/* Achievements: Clean Editorial Statistics */}
            <AchievementsSection />

            {/* Industry Credentials & Certifications */}
            <CertificationsSection />

            {/* Experience: Real-World Internship & Engineering Milestones */}
            <ExperienceSection />

            {/* Digital Resume Viewer with Top-Right Download Button */}
            <ResumeSection />

            {/* Contact Section: Large Powerful Typography */}
            <ContactSection />
          </div>
        ) : (
          <div key="non-technical-mode">
            {/* Non-Technical Experience: Creative, Personal & Design */}
            <CreativePortfolioView 
              onSwitchToTech={() => handleModeChange('technical')}
            />
          </div>
        )}
      </main>

      {/* 17. Minimal Editorial Footer */}
      <PortfolioFooter />

      {/* Interactive Developer Terminal Drawer */}
      <TerminalDrawer
        isOpen={isTerminalOpen}
        onClose={() => setIsTerminalOpen(false)}
      />

    </div>
  );
}

