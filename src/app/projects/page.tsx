'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { FolderKanban, Star, ExternalLink, Github, Eye, Plus, ArrowUpRight } from 'lucide-react';

export default function ProjectsPage() {
  const { projects } = useDeveloperStore();
  const [filterCategory, setFilterCategory] = useState('All');

  const filteredProjects = filterCategory === 'All'
    ? projects
    : projects.filter(p => p.category === filterCategory);

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <FolderKanban className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Project Case Studies Hub</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Deep-dive case studies complete with architecture diagrams, tech stacks, changelogs, live demos, and GitHub statistics.
          </p>
        </div>

        <Link
          href="/admin"
          className="px-4 py-2 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold transition-all flex items-center gap-1.5 shadow-glow-accent"
        >
          <Plus className="w-4 h-4" />
          <span>Add Project in CMS</span>
        </Link>
      </div>

      {/* Filter Tabs */}
      <div className="flex items-center gap-1.5 bg-slate-900 p-1.5 rounded-2xl border border-slate-800 text-xs w-max">
        {['All', 'Full-Stack SaaS', 'AI / Machine Learning', 'Developer Tool'].map((cat) => (
          <button
            key={cat}
            onClick={() => setFilterCategory(cat)}
            className={`px-3 py-1 rounded-xl font-medium transition-all ${
              filterCategory === cat ? 'bg-indigo-600 text-white shadow-sm' : 'text-slate-400 hover:text-white'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Projects Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {filteredProjects.map((p) => (
          <div
            key={p.id}
            className="glass-panel p-5 rounded-3xl border border-slate-800 hover:border-indigo-500/40 transition-all flex flex-col justify-between space-y-4 bg-slate-900/60"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-[10px] font-mono px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20 font-bold">
                  {p.category}
                </span>
                <span className="text-xs font-mono font-bold text-emerald-400">{p.status} ({p.progress}%)</span>
              </div>

              <h2 className="text-xl font-extrabold text-white">{p.title}</h2>
              <p className="text-xs text-slate-300 leading-relaxed">{p.tagline}</p>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {p.techStack.map((tech, idx) => (
                  <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-300 border border-slate-700">
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs">
              <div className="flex items-center gap-3 text-slate-400 font-mono text-[11px]">
                <span className="flex items-center gap-1"><Eye className="w-3.5 h-3.5 text-indigo-400" /> {p.views}</span>
                <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-amber-400" /> {p.stars}</span>
              </div>

              <div className="flex items-center gap-2">
                {p.githubUrl && (
                  <a href={p.githubUrl} target="_blank" rel="noreferrer" className="p-2 rounded-xl bg-slate-800 text-slate-300 hover:text-white">
                    <Github className="w-4 h-4" />
                  </a>
                )}
                <Link
                  href={`/projects/${p.id}`}
                  className="px-3.5 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-semibold text-xs flex items-center gap-1"
                >
                  <span>Case Study</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>

    </div>
  );
}
