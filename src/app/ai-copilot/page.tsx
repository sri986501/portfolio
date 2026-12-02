'use client';

import React, { useState } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { Sparkles, Target, Award, Trophy, BookOpen, RefreshCw, FileText, CheckCircle2 } from 'lucide-react';

export default function AICopilotPage() {
  const { aiRecommendations, skillGaps, user } = useDeveloperStore();
  const [activeTab, setActiveTab] = useState<'recommendations' | 'skillGaps' | 'resume'>('recommendations');
  const [isGenerating, setIsGenerating] = useState(false);

  const handleTriggerAnalysis = () => {
    setIsGenerating(true);
    setTimeout(() => setIsGenerating(false), 1200);
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header Banner */}
      <div className="glass-panel p-6 rounded-3xl border border-purple-500/30 bg-gradient-to-r from-slate-900 via-purple-950/40 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Sparkles className="w-6 h-6 text-purple-400" />
            <h1 className="text-2xl font-black text-white">AI Career Copilot</h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            Autonomous career intelligence evaluating your GitHub commits, contest ratings, project architecture, and LMS progress to optimize your trajectory.
          </p>
        </div>

        <button
          onClick={handleTriggerAnalysis}
          disabled={isGenerating}
          className="px-5 py-2.5 rounded-2xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs shadow-glow-accent transition-all flex items-center gap-2"
        >
          <RefreshCw className={`w-4 h-4 ${isGenerating ? 'animate-spin' : ''}`} />
          <span>{isGenerating ? 'Analyzing Portfolio...' : 'Re-Run AI Analysis'}</span>
        </button>
      </div>

      {/* Tabs */}
      <div className="flex items-center gap-2 border-b border-slate-800 pb-2">
        <button
          onClick={() => setActiveTab('recommendations')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'recommendations' ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          AI Recommendations ({aiRecommendations.length})
        </button>
        <button
          onClick={() => setActiveTab('skillGaps')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'skillGaps' ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Skill Gap Analyzer ({skillGaps.length})
        </button>
        <button
          onClick={() => setActiveTab('resume')}
          className={`px-4 py-2 rounded-xl text-xs font-semibold transition-all ${
            activeTab === 'resume' ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' : 'text-slate-400 hover:text-white'
          }`}
        >
          Smart Resume Generator
        </button>
      </div>

      {/* Tab 1: AI Recommendations */}
      {activeTab === 'recommendations' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {aiRecommendations.map((rec) => (
            <div key={rec.id} className="glass-panel p-5 rounded-2xl border border-slate-800 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-[10px] font-mono font-bold px-2.5 py-0.5 rounded-full bg-purple-500/10 text-purple-300 border border-purple-500/20">
                    {rec.category}
                  </span>
                  <span className="text-xs font-mono font-bold text-emerald-400">{rec.matchPercentage}% Match</span>
                </div>

                <h3 className="text-base font-extrabold text-white">{rec.title}</h3>
                <p className="text-xs text-slate-300 leading-relaxed">{rec.description}</p>
              </div>

              <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
                <div className="flex gap-1">
                  {rec.tags.map((t, idx) => (
                    <span key={idx} className="text-[10px] font-mono px-2 py-0.5 rounded bg-slate-800 text-slate-400">
                      #{t}
                    </span>
                  ))}
                </div>

                {rec.actionUrl && (
                  <a href={rec.actionUrl} target="_blank" rel="noreferrer" className="text-xs font-semibold text-purple-400 hover:underline flex items-center gap-1">
                    <span>Action →</span>
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Tab 2: Skill Gap Analyzer */}
      {activeTab === 'skillGaps' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <h2 className="text-base font-bold text-white">Target Skill Gap Breakdown</h2>
          <div className="space-y-4">
            {skillGaps.map((sg, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <div>
                    <span className="font-bold text-white">{sg.skill}</span>
                    <span className="text-[10px] text-slate-400 font-mono ml-2">[{sg.category}]</span>
                  </div>
                  <div className="font-mono text-slate-300">
                    Current: <strong className="text-indigo-400">{sg.currentLevel}%</strong> → Target: <strong className="text-emerald-400">{sg.targetLevel}%</strong>
                  </div>
                </div>

                <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-indigo-500 to-emerald-400 rounded-full" style={{ width: `${sg.currentLevel}%` }}></div>
                </div>

                <p className="text-xs text-slate-400 font-mono">💡 AI Recommendation: {sg.recommendation}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Resume Generator */}
      {activeTab === 'resume' && (
        <div className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-base font-bold text-white">AI-Generated Resume Version Compare</h2>
              <p className="text-xs text-slate-400">Automated resume generator formatted from your latest DevOS metrics.</p>
            </div>
            <button className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold shadow-glow-accent">
              Export PDF Resume
            </button>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 font-mono text-xs text-slate-300 space-y-3 leading-relaxed">
            <p className="text-white font-bold text-sm">{user.name} — {user.title}</p>
            <p className="text-indigo-400">Email: {user.email} | GitHub: github.com/{user.username} | Portfolio Score: {user.developerScore}</p>
            <div className="border-t border-slate-800 pt-2">
              <strong className="text-slate-200">CORE COMPETENCIES:</strong> Next.js 14, TypeScript, Python, FastAPI, Recharts, PostgreSQL, LangChain AI Agents, Competitive Problem Solving (642 solved).
            </div>
            <div className="border-t border-slate-800 pt-2">
              <strong className="text-slate-200">KEY PROJECTS:</strong> DevOS Developer Intelligence Platform, NexusAI Autonomous Agent Engine.
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
