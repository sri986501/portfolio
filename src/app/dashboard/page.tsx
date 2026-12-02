'use client';

import React from 'react';
import Link from 'next/link';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { DeveloperScoreCard } from '@/components/dashboard/DeveloperScoreCard';
import { HeatmapCalendar } from '@/components/dashboard/HeatmapCalendar';
import { 
  Sparkles, 
  Share2, 
  Calendar, 
  Code2, 
  GitBranch, 
  FolderKanban, 
  BookOpen, 
  Trophy, 
  RefreshCw, 
  ExternalLink,
  ArrowUpRight,
  Clock,
  Plus,
  ShieldCheck,
  FileText,
  Download,
  CheckCircle2,
  ArrowRight
} from 'lucide-react';

export default function DashboardPage() {
  const { 
    user, 
    connectors, 
    contests, 
    projects, 
    aiRecommendations, 
    learningItems,
    resumes,
    activeResumeId,
    resumeVersions
  } = useDeveloperStore();

  const connectedCount = connectors.filter(c => c.connected).length;
  const upcomingContests = contests.slice(0, 3);
  const activeProjects = projects.slice(0, 2);

  const activeResume = resumes.find(r => r.id === activeResumeId) || resumes[0];
  
  // Calculate completion percentage based on present sections
  const calculateCompletion = () => {
    if (!activeResume) return 85;
    let score = 0;
    let total = 10;
    if (activeResume.personalInfo?.fullName) score++;
    if (activeResume.summary) score++;
    if (activeResume.education?.length) score++;
    if (activeResume.experience?.length) score++;
    if (activeResume.projects?.length) score++;
    if (activeResume.skills?.length) score++;
    if (activeResume.certificates?.length) score++;
    if (activeResume.achievements?.length) score++;
    if (activeResume.codingProfiles?.length) score++;
    if (activeResume.languages?.length) score++;
    return Math.round((score / total) * 100);
  };

  const completionPct = calculateCompletion();
  const latestVersion = resumeVersions.find(v => v.resumeId === activeResume?.id) || resumeVersions[0];

  const handleQuickDownload = () => {
    window.open('/resume?print=true', '_blank');
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Welcome Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-slate-800 relative overflow-hidden bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4 z-10 relative">
          
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                Logged in as @{user.username}
              </span>
              <span className="text-xs font-mono text-emerald-400 flex items-center gap-1">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                {user.currentStatus}
              </span>
            </div>
            <h1 className="text-2xl md:text-3xl font-black text-white tracking-tight">
              Welcome back, {user.name} 👋
            </h1>
            <p className="text-xs text-slate-300 font-mono">
              Now Building: <strong className="text-indigo-300">{user.nowBuilding}</strong>
            </p>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/resume"
              className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-500 hover:to-purple-500 text-white font-bold text-xs transition-all flex items-center gap-1.5 shadow-glow-accent"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume Builder</span>
            </Link>

            <Link
              href="/admin"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <ShieldCheck className="w-3.5 h-3.5 text-indigo-400" />
              <span>Admin CMS</span>
            </Link>

            <Link
              href="/platforms"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs border border-slate-700 transition-all flex items-center gap-1.5"
            >
              <Share2 className="w-3.5 h-3.5 text-indigo-400" />
              <span>15 Connectors ({connectedCount})</span>
            </Link>
          </div>

        </div>
      </div>

      {/* RESUME BUILDER DASHBOARD CARD */}
      <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 via-indigo-950/30 to-purple-950/20 relative overflow-hidden shadow-xl">
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          
          <div className="space-y-2 max-w-xl">
            <div className="flex flex-wrap items-center gap-2">
              <span className="px-2.5 py-1 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 text-xs font-mono font-bold flex items-center gap-1.5">
                <FileText className="w-3.5 h-3.5 text-indigo-400" />
                Resume Builder Active
              </span>
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 text-xs font-mono font-semibold flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                Status: {activeResume?.isDefault ? 'Primary Default Resume' : 'Active Profile'}
              </span>
            </div>

            <h2 className="text-xl font-black text-white tracking-tight flex items-center gap-2">
              <span>{activeResume?.title || 'Software Engineer Resume'}</span>
              <span className="text-xs font-mono font-normal text-slate-400">({activeResume?.targetRole})</span>
            </h2>

            <div className="grid grid-cols-2 sm:grid-cols-3 gap-4 pt-1">
              <div>
                <span className="text-[11px] text-slate-400 font-mono block">Resume Completion</span>
                <div className="flex items-center gap-2 mt-1">
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden max-w-[100px]">
                    <div className="bg-gradient-to-r from-indigo-500 to-emerald-400 h-full rounded-full transition-all" style={{ width: `${completionPct}%` }}></div>
                  </div>
                  <span className="text-xs font-bold font-mono text-emerald-400">{completionPct}%</span>
                </div>
              </div>

              <div>
                <span className="text-[11px] text-slate-400 font-mono block">Latest Version</span>
                <span className="text-xs font-bold text-slate-200 mt-1 block truncate">
                  {latestVersion ? latestVersion.versionName : 'v1.0 - Default'}
                </span>
              </div>

              <div>
                <span className="text-[11px] text-slate-400 font-mono block">Template Layout</span>
                <span className="text-xs font-bold text-indigo-300 capitalize mt-1 block">
                  {activeResume?.templateId || 'Professional'} PDF
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={handleQuickDownload}
              className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs border border-slate-700 transition-all flex items-center gap-2 shadow-lg"
            >
              <Download className="w-4 h-4 text-emerald-400" />
              <span>Quick Download PDF</span>
            </button>

            <Link
              href="/resume"
              className="px-4 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs transition-all flex items-center gap-2 shadow-glow-accent"
            >
              <span>Open Resume Builder</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>


      {/* Developer Score breakdown */}
      <DeveloperScoreCard />

      {/* Main Grid: 2 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        
        {/* Left Column */}
        <div className="lg:col-span-2 space-y-6">
          
          <HeatmapCalendar />

          {/* Upcoming Contests */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">Upcoming Platform Contests</h3>
              </div>
              <Link href="/events" className="text-xs text-indigo-400 hover:underline flex items-center gap-1 font-mono">
                <span>View All ({contests.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="space-y-3">
              {upcomingContests.map((c) => (
                <div key={c.id} className="p-3 rounded-xl bg-slate-900/60 border border-slate-800 flex items-center justify-between gap-3 hover:border-indigo-500/30 transition-all">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-indigo-500/10 text-indigo-400 border border-indigo-500/20">
                        {c.platform}
                      </span>
                      <span className="text-xs font-bold text-white">{c.title}</span>
                    </div>
                    <p className="text-[11px] text-slate-400 flex items-center gap-2 font-mono">
                      <Clock className="w-3 h-3 text-slate-500" />
                      <span>{new Date(c.startTime).toLocaleString()} ({c.durationMinutes} mins)</span>
                    </p>
                  </div>

                  <a
                    href={c.url}
                    target="_blank"
                    rel="noreferrer"
                    className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-xs font-semibold text-slate-200 flex items-center gap-1 border border-slate-700"
                  >
                    <span>Register</span>
                    <ExternalLink className="w-3 h-3 text-slate-400" />
                  </a>
                </div>
              ))}
            </div>
          </div>

          {/* Active Projects */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <FolderKanban className="w-4 h-4 text-purple-400" />
                <h3 className="text-sm font-bold text-white">Active Projects Showcase</h3>
              </div>
              <Link href="/projects" className="text-xs text-indigo-400 hover:underline flex items-center gap-1 font-mono">
                <span>All Projects ({projects.length})</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {activeProjects.map((p) => (
                <div key={p.id} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2 hover:border-indigo-500/40 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-purple-500/10 text-purple-300 border border-purple-500/20">
                        {p.category}
                      </span>
                      <span className="text-[11px] text-emerald-400 font-mono font-bold">{p.status} ({p.progress}%)</span>
                    </div>
                    <h4 className="text-sm font-extrabold text-white">{p.title}</h4>
                    <p className="text-xs text-slate-400 line-clamp-2 mt-1">{p.tagline}</p>
                  </div>

                  <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between">
                    <div className="flex flex-wrap gap-1">
                      {p.techStack.slice(0, 3).map((t, idx) => (
                        <span key={idx} className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-slate-800 text-slate-300">
                          {t}
                        </span>
                      ))}
                    </div>
                    <Link href={`/projects/${p.id}`} className="text-xs font-semibold text-indigo-400 hover:underline">
                      Details →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </div>

        {/* Right Column */}
        <div className="space-y-6">
          
          {/* AI Career Insights */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 bg-gradient-to-b from-slate-900 via-purple-950/20 to-slate-900">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-purple-400" />
              <h3 className="text-sm font-bold text-white">AI Career Copilot Insights</h3>
            </div>

            <div className="space-y-2.5">
              {aiRecommendations.map((rec) => (
                <div key={rec.id} className="p-3 rounded-xl bg-slate-900/80 border border-purple-500/20 space-y-1">
                  <div className="flex items-center justify-between text-[11px]">
                    <span className="text-purple-300 font-bold">{rec.category}</span>
                    <span className="text-emerald-400 font-mono">{rec.matchPercentage}% Match</span>
                  </div>
                  <h4 className="text-xs font-semibold text-white">{rec.title}</h4>
                  <p className="text-[11px] text-slate-400 leading-snug">{rec.description}</p>
                </div>
              ))}
            </div>

            <Link href="/ai-copilot" className="block w-full text-center py-2 rounded-xl bg-purple-950 hover:bg-purple-900 text-purple-200 text-xs font-semibold border border-purple-500/30">
              Open Full AI Copilot Hub →
            </Link>
          </div>

          {/* Connected Platforms Widget */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Share2 className="w-4 h-4 text-indigo-400" />
                <h3 className="text-sm font-bold text-white">Connected Platforms</h3>
              </div>
              <span className="text-xs font-mono text-slate-400">{connectedCount} / 15 Active</span>
            </div>

            <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
              {connectors.map((c) => (
                <div key={c.id} className="flex items-center justify-between p-2 rounded-xl bg-slate-900/50 border border-slate-800/80 text-xs">
                  <div className="flex items-center gap-2">
                    <span className={`w-2 h-2 rounded-full ${c.connected ? 'bg-emerald-500' : 'bg-slate-600'}`}></span>
                    <span className="text-slate-200 font-medium">{c.name}</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-400">{c.connected ? `@${c.username}` : 'Disconnected'}</span>
                </div>
              ))}
            </div>

            <Link href="/platforms" className="block w-full text-center py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700">
              Manage All 15 Platform Connectors →
            </Link>
          </div>

          {/* Learning Progress */}
          <div className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-white">Active Learning LMS</h3>
              </div>
            </div>

            <div className="space-y-3">
              {learningItems.slice(0, 2).map((item) => (
                <div key={item.id} className="space-y-1">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-slate-200 font-medium truncate max-w-[180px]">{item.title}</span>
                    <span className="text-emerald-400 font-mono font-bold">{item.progress}%</span>
                  </div>
                  <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                    <div className="h-full bg-emerald-500 rounded-full" style={{ width: `${item.progress}%` }}></div>
                  </div>
                </div>
              ))}
            </div>

            <Link href="/learning" className="block w-full text-center py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-semibold border border-slate-700">
              View Learning Dashboard →
            </Link>
          </div>

        </div>

      </div>

    </div>
  );
}
