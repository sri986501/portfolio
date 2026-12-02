'use client';

import React from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { FolderKanban, Star, ExternalLink, Github, Eye, Download, CheckCircle2, ArrowLeft, Cpu } from 'lucide-react';

export default function ProjectDetailPage() {
  const params = useParams();
  const { projects } = useDeveloperStore();

  const projectId = (params?.id as string) || 'p_devos';
  const project = projects.find(p => p.id === projectId || p.slug === projectId) || projects[0];

  return (
    <div className="space-y-6 font-sans max-w-5xl">
      
      <Link href="/projects" className="inline-flex items-center gap-1.5 text-xs text-indigo-400 hover:underline font-mono">
        <ArrowLeft className="w-3.5 h-3.5" />
        <span>Back to Projects Hub</span>
      </Link>

      {/* Hero Banner */}
      <div className="glass-panel p-6 md:p-8 rounded-3xl border border-slate-800 space-y-4 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900">
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-mono font-bold px-3 py-1 rounded-full bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
            {project.category}
          </span>
          <span className="text-xs font-mono font-bold text-emerald-400">{project.status} ({project.progress}%)</span>
          <span className="text-xs font-mono text-slate-400">{project.version}</span>
        </div>

        <h1 className="text-3xl md:text-4xl font-black text-white tracking-tight">{project.title}</h1>
        <p className="text-sm text-slate-300 leading-relaxed">{project.description}</p>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          {project.demoUrl && (
            <a href={project.demoUrl} target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-2xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-glow-accent flex items-center gap-2">
              <span>Live Demo</span>
              <ExternalLink className="w-4 h-4" />
            </a>
          )}
          {project.githubUrl && (
            <a href={project.githubUrl} target="_blank" rel="noreferrer" className="px-5 py-2.5 rounded-2xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 flex items-center gap-2">
              <Github className="w-4 h-4" />
              <span>GitHub Repo</span>
            </a>
          )}
        </div>
      </div>

      {/* Tech Stack & Key Features */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
          <h3 className="text-base font-bold text-white">Technology Stack</h3>
          <div className="flex flex-wrap gap-2">
            {project.techStack.map((t, idx) => (
              <span key={idx} className="px-3 py-1 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-indigo-300">
                {t}
              </span>
            ))}
          </div>
        </div>

        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-3">
          <h3 className="text-base font-bold text-white">Key Features</h3>
          <div className="space-y-1.5 text-xs text-slate-300">
            {project.features.map((f, idx) => (
              <div key={idx} className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{f}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
