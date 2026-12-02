'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { ResumeTemplates } from '@/components/resume/ResumeTemplates';
import { 
  ShieldCheck, 
  FileText, 
  CheckCircle2, 
  Plus, 
  Copy, 
  Trash2, 
  Eye, 
  Download, 
  Star, 
  BarChart3, 
  ArrowRight,
  RefreshCw,
  Sliders,
  Sparkles
} from 'lucide-react';

export default function AdminResumeManagementPage() {
  const {
    resumes,
    activeResumeId,
    setActiveResume,
    setDefaultResume,
    deleteResume,
    duplicateResume,
    createResume,
    resumeVersions,
    isAuthenticated,
    loginWithGoogle
  } = useDeveloperStore();

  const [previewResumeId, setPreviewResumeId] = useState<string | null>(null);
  const [newTitle, setNewTitle] = useState('');

  if (!isAuthenticated) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center text-center p-6 space-y-4">
        <ShieldCheck className="w-12 h-12 text-rose-500 animate-bounce" />
        <h1 className="text-xl font-bold text-white">Admin Access Restricted</h1>
        <p className="text-xs text-slate-400 max-w-sm">Please log in to manage administrative resume configurations and default profiles.</p>
        <button
          onClick={loginWithGoogle}
          className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-glow-accent"
        >
          Login to Access Admin Panel
        </button>
      </div>
    );
  }

  const selectedPreview = resumes.find(r => r.id === (previewResumeId || activeResumeId)) || resumes[0];

  const handleCreateNew = () => {
    if (!newTitle.trim()) return;
    createResume(newTitle.trim());
    setNewTitle('');
  };

  return (
    <div className="space-y-6 font-sans pb-16">
      
      {/* Admin Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20 flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" /> Logged In as Admin
              </span>
              <span className="text-xs font-mono text-slate-400">
                {resumes.length} Total Profiles Managed
              </span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <span>Admin Resume Management CMS</span>
            </h1>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/resume"
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-glow-accent transition-all flex items-center gap-2"
            >
              <FileText className="w-4 h-4" />
              <span>Launch Studio Editor</span>
            </Link>
          </div>
        </div>
      </div>

      {/* Metrics Row */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Total Resume Profiles</span>
          <span className="text-2xl font-black text-white block">{resumes.length}</span>
          <span className="text-[10px] text-indigo-400 font-mono">Multi-target support active</span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Primary Public Resume</span>
          <span className="text-sm font-extrabold text-emerald-400 block truncate">
            {resumes.find(r => r.isDefault)?.title || resumes[0]?.title}
          </span>
          <span className="text-[10px] text-slate-400 font-mono">Served to public download button</span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">Saved History Snapshots</span>
          <span className="text-2xl font-black text-purple-400 block">{resumeVersions.length}</span>
          <span className="text-[10px] text-slate-400 font-mono">Restoreable versions</span>
        </div>

        <div className="glass-panel p-4 rounded-2xl border border-slate-800 space-y-1">
          <span className="text-[11px] font-mono text-slate-400">ATS Parsing Readiness</span>
          <span className="text-2xl font-black text-emerald-400 block">100%</span>
          <span className="text-[10px] text-emerald-400 font-mono">Verified standard schemas</span>
        </div>
      </div>

      {/* Quick Add Bar */}
      <div className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center gap-3">
        <input
          type="text"
          placeholder="Quick Add Target Resume Title (e.g. Lead Cloud Architect)"
          value={newTitle}
          onChange={(e) => setNewTitle(e.target.value)}
          className="w-full px-3.5 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
        />
        <button
          onClick={handleCreateNew}
          className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shrink-0 flex items-center gap-1 shadow-glow-accent"
        >
          <Plus className="w-4 h-4" /> Add Resume Profile
        </button>
      </div>

      {/* Main Grid: Profiles List & Admin Preview */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        
        {/* Profiles Table / List (LG: 7 Cols) */}
        <div className="lg:col-span-7 space-y-4">
          <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4">
            <h3 className="text-sm font-bold text-white">All Managed Resume Profiles</h3>

            <div className="space-y-3">
              {resumes.map((r) => (
                <div
                  key={r.id}
                  className={`p-4 rounded-2xl border space-y-3 transition-all ${
                    r.id === activeResumeId
                      ? 'bg-slate-900 border-indigo-500/50 shadow-lg'
                      : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                  }`}
                >
                  <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2">
                    <div className="space-y-0.5">
                      <div className="flex items-center gap-2">
                        <span className="text-sm font-extrabold text-white">{r.title}</span>
                        {r.isDefault && (
                          <span className="px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-[10px] font-mono font-bold flex items-center gap-1">
                            <Star className="w-3 h-3 fill-emerald-400 text-emerald-400" /> Default Public PDF
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-slate-400 font-mono">Target Role: <strong className="text-indigo-300">{r.targetRole}</strong></p>
                    </div>

                    <span className="text-[10px] font-mono px-2.5 py-1 rounded-full bg-slate-800 text-slate-300 border border-slate-700 capitalize">
                      Template: {r.templateId}
                    </span>
                  </div>

                  <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-slate-800/80 text-xs">
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => {
                          setActiveResume(r.id);
                          setPreviewResumeId(r.id);
                        }}
                        className="px-2.5 py-1 rounded-lg bg-indigo-600/20 text-indigo-300 border border-indigo-500/30 font-semibold hover:bg-indigo-600/30 flex items-center gap-1"
                      >
                        <Eye className="w-3.5 h-3.5" /> Select / Preview
                      </button>

                      {!r.isDefault && (
                        <button
                          onClick={() => setDefaultResume(r.id)}
                          className="px-2.5 py-1 rounded-lg bg-slate-800 text-slate-300 border border-slate-700 hover:text-white font-semibold flex items-center gap-1"
                        >
                          <Star className="w-3.5 h-3.5 text-amber-400" /> Make Default
                        </button>
                      )}
                    </div>

                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => duplicateResume(r.id)}
                        className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
                        title="Duplicate"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>

                      {resumes.length > 1 && (
                        <button
                          onClick={() => deleteResume(r.id)}
                          className="p-1.5 rounded-lg bg-slate-800 hover:bg-rose-500/20 text-rose-400 border border-slate-700"
                          title="Delete"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Live Admin Preview Panel (LG: 5 Cols) */}
        <div className="lg:col-span-5 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider">Admin Live Inspector</span>
            <span className="text-xs font-mono text-indigo-400">{selectedPreview.title}</span>
          </div>

          <div className="bg-slate-900/60 p-4 rounded-3xl border border-slate-800 min-h-[600px] overflow-x-auto">
            <ResumeTemplates resume={selectedPreview} previewMode={true} />
          </div>
        </div>

      </div>

    </div>
  );
}
