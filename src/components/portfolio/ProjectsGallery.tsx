'use client';

import React, { useState } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { INITIAL_PROJECTS } from '@/lib/data/mockDeveloperData';
import { ProjectItem } from '@/lib/types';
import { ProjectCaseStudyModal } from './ProjectCaseStudyModal';
import { ArrowRight, ArrowUpRight, Sparkles } from 'lucide-react';

export const ProjectsGallery: React.FC = () => {
  const { projects } = useDeveloperStore();
  const projectList = (projects && projects.length > 0) ? projects : INITIAL_PROJECTS;
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  // Specified order of 6 projects
  const orderedSlugs = [
    'skillverse-ai',
    'resume-screening-ai',
    'lecture-notes-generation',
    'farm-fresh-platform',
    'collab-space-platform',
    'ai-real-world-systems'
  ];

  const sortedProjects = [...projectList].sort((a, b) => {
    const idxA = orderedSlugs.indexOf(a.slug);
    const idxB = orderedSlugs.indexOf(b.slug);
    if (idxA !== -1 && idxB !== -1) return idxA - idxB;
    if (idxA !== -1) return -1;
    if (idxB !== -1) return 1;
    return 0;
  });

  return (
    <section 
      id="projects" 
      aria-label="Selected Projects"
      className="py-16 sm:py-20 lg:py-24 px-4 sm:px-8 lg:px-14 bg-[#090A0C] text-white relative overflow-hidden border-b border-white/[0.05]"
    >
      {/* Background Soft Ambient Glow */}
      <div className="absolute top-1/4 right-0 w-[600px] h-[600px] bg-[#A77CF2]/[0.03] rounded-full blur-[170px] pointer-events-none" />

      <div className="max-w-7xl mx-auto relative z-10 space-y-20">
        
        {/* Section Header */}
        <div className="space-y-6">
          <div className="flex items-center gap-2.5">
            <span className="w-2 h-2 rounded-full bg-[#A77CF2]" />
            <span className="font-mono text-[11px] sm:text-xs tracking-[0.25em] text-[#A77CF2] uppercase font-bold">
              03 — SELECTED WORK
            </span>
          </div>

          <h2 className="text-6xl sm:text-7xl lg:text-8xl xl:text-9xl font-black uppercase tracking-tighter leading-[0.88] select-none">
            SELECTED<br />
            <span className="text-zinc-500 hover:text-white transition-colors duration-300">
              PROJECTS.
            </span>
          </h2>
          <p className="text-sm sm:text-base text-zinc-400 max-w-2xl leading-relaxed">
            Full-stack architectures and applied machine learning systems built end-to-end. Click any project to open the technical case study.
          </p>
        </div>

        {/* Large Editorial Visual Blocks (One project per block, massive cards with huge whitespace) */}
        <div className="space-y-10 sm:space-y-12">
          {sortedProjects.map((project, idx) => {
            const projectNumber = String(idx + 1).padStart(2, '0');

            return (
              <div
                key={project.id}
                onClick={() => setSelectedProject(project)}
                className="group relative rounded-[2rem] bg-gradient-to-br from-[#12141A] to-[#0A0B0E] border border-white/[0.08] hover:border-[#A77CF2]/50 p-8 sm:p-12 lg:p-16 transition-all duration-500 ease-out hover:-translate-y-1.5 hover:scale-[1.008] hover:shadow-[0_25px_60px_rgba(0,0,0,0.8)] cursor-pointer overflow-hidden"
              >
                {/* Soft Radial Glow that expands on Hover */}
                <div className="absolute -top-20 -right-20 w-80 h-80 bg-[#A77CF2]/[0.03] rounded-full blur-3xl pointer-events-none group-hover:bg-[#A77CF2]/[0.12] transition-all duration-500" />

                <div className="relative z-10 flex flex-col justify-between space-y-10">
                  
                  {/* Top Bar: Large Project Number & Category Pill */}
                  <div className="flex items-center justify-between pb-6 border-b border-white/[0.07]">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-3xl sm:text-4xl font-black text-[#A77CF2]">
                        {projectNumber}
                      </span>
                      <span className="text-zinc-600 font-mono text-sm hidden sm:inline">/</span>
                      <span className="text-zinc-400 font-mono text-xs uppercase tracking-widest hidden sm:inline">
                        PRODUCTION SYSTEM
                      </span>
                    </div>

                    <span className="px-4 py-1.5 rounded-full text-[11px] font-mono uppercase tracking-wider bg-white/[0.04] text-zinc-300 border border-white/[0.08] group-hover:border-[#A77CF2]/40 transition-colors">
                      {project.category}
                    </span>
                  </div>

                  {/* Middle: Huge Project Title & Description */}
                  <div className="space-y-4 max-w-4xl">
                    <h3 className="text-3xl sm:text-4xl lg:text-5xl font-black uppercase tracking-tight text-white group-hover:text-white transition-colors leading-[1.05]">
                      {project.title}
                    </h3>
                    <p className="text-sm sm:text-base text-zinc-400 font-normal leading-relaxed pt-1">
                      {project.description || project.tagline}
                    </p>
                  </div>

                  {/* Bottom: Technology Stack & Animated Arrow CTA */}
                  <div className="pt-8 border-t border-white/[0.06] flex flex-col md:flex-row md:items-end justify-between gap-6">
                    {/* Tech Stack Pills */}
                    <div className="flex flex-wrap gap-2">
                      {project.techStack.map((tech) => (
                        <span
                          key={tech}
                          className="px-3.5 py-1.5 rounded-full text-xs font-mono bg-white/[0.03] border border-white/[0.08] text-zinc-300 group-hover:border-white/[0.14] group-hover:text-white transition-colors"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    {/* Arrow / CTA Action */}
                    <div className="flex items-center gap-3 text-xs font-mono uppercase tracking-widest text-zinc-400 group-hover:text-white transition-colors self-start md:self-auto">
                      <span>VIEW CASE STUDY</span>
                      <div className="w-9 h-9 rounded-full bg-white/[0.04] border border-white/[0.1] group-hover:border-[#A77CF2] group-hover:bg-[#A77CF2] group-hover:text-black flex items-center justify-center transition-all duration-300">
                        <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
                      </div>
                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>

      {/* Case Study Modal */}
      {selectedProject && (
        <ProjectCaseStudyModal
          project={selectedProject}
          onClose={() => setSelectedProject(null)}
        />
      )}
    </section>
  );
};
