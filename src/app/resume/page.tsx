'use client';

import React, { useState, useEffect } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { ResumeTemplates } from '@/components/resume/ResumeTemplates';
import { ResumeProfile, ResumeTemplateId } from '@/lib/types';
import { 
  FileText, 
  Plus, 
  Copy, 
  Trash2, 
  RefreshCw, 
  Eye, 
  EyeOff, 
  ArrowUp, 
  ArrowDown, 
  Save, 
  Download, 
  History, 
  CheckCircle2, 
  Sparkles, 
  Layout, 
  Printer, 
  Code, 
  FileCode, 
  Layers,
  ChevronDown,
  ChevronUp,
  Share2,
  Edit3
} from 'lucide-react';

export default function ResumeBuilderPage() {
  const {
    resumes,
    activeResumeId,
    setActiveResume,
    createResume,
    updateResume,
    deleteResume,
    duplicateResume,
    syncPortfolioToResume,
    saveResumeVersion,
    restoreResumeVersion,
    deleteResumeVersion,
    resumeVersions
  } = useDeveloperStore();

  const activeResume = resumes.find(r => r.id === activeResumeId) || resumes[0];

  const [activeTab, setActiveTab] = useState<'editor' | 'templates' | 'versions' | 'export'>('editor');
  const [activeSection, setActiveSection] = useState<string>('personalInfo');
  const [newResumeTitle, setNewResumeTitle] = useState('');
  const [showNewModal, setShowNewModal] = useState(false);
  const [versionNote, setVersionNote] = useState('');
  const [compareVersionId, setCompareVersionId] = useState<string | null>(null);

  // Check URL query parameters for export or print triggers
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      if (params.get('tab') === 'export') {
        setActiveTab('export');
      }
      if (params.get('print') === 'true') {
        setTimeout(() => {
          window.print();
        }, 500);
      }
    }
  }, []);

  if (!activeResume) return null;

  const handleCreateNew = () => {
    if (!newResumeTitle.trim()) return;
    const newId = createResume(newResumeTitle.trim());
    setNewResumeTitle('');
    setShowNewModal(false);
    setActiveResume(newId);
  };

  const handleExportJSON = () => {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(activeResume, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${activeResume.title.toLowerCase().replace(/\s+/g, '-')}-export.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportMarkdown = () => {
    const mdContent = `# ${activeResume.personalInfo.fullName}\n**${activeResume.personalInfo.headline}**\nEmail: ${activeResume.personalInfo.email} | Phone: ${activeResume.personalInfo.phone} | Location: ${activeResume.personalInfo.location}\n\n## Summary\n${activeResume.summary || activeResume.personalInfo.summary}\n\n## Experience\n${activeResume.experience.map(e => `### ${e.role} - ${e.company} (${e.startDate} - ${e.endDate})\n${e.description}\n`).join('\n')}\n\n## Education\n${activeResume.education.map(e => `- **${e.degree} in ${e.fieldOfStudy}**, ${e.institution} (${e.startDate} - ${e.endDate})\n`).join('')}\n\n## Skills\n${activeResume.skills.map(s => s.name).join(', ')}\n`;
    
    const dataStr = "data:text/markdown;charset=utf-8," + encodeURIComponent(mdContent);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${activeResume.title.toLowerCase().replace(/\s+/g, '-')}-resume.md`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const handleExportHTML = () => {
    const htmlContent = `<!DOCTYPE html><html><head><title>${activeResume.personalInfo.fullName} - Resume</title><style>body{font-family:sans-serif;padding:40px;max-width:800px;margin:0 auto;color:#1e293b}h1{color:#0f172a;margin-bottom:4px}h2{border-bottom:2px solid #6366f1;padding-bottom:4px;margin-top:24px;color:#312e81}.meta{color:#64748b;font-size:14px;margin-bottom:20px}</style></head><body><h1>${activeResume.personalInfo.fullName}</h1><p><strong>${activeResume.personalInfo.headline}</strong></p><p class="meta">${activeResume.personalInfo.email} | ${activeResume.personalInfo.phone} | ${activeResume.personalInfo.location}</p><h2>Summary</h2><p>${activeResume.summary}</p><h2>Experience</h2>${activeResume.experience.map(e => `<div><h3>${e.role} - ${e.company} (${e.startDate} - ${e.endDate})</h3><p>${e.description}</p></div>`).join('')}<h2>Skills</h2><p>${activeResume.skills.map(s => s.name).join(', ')}</p></body></html>`;
    
    const dataStr = "data:text/html;charset=utf-8," + encodeURIComponent(htmlContent);
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `${activeResume.title.toLowerCase().replace(/\s+/g, '-')}-resume.html`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  const templatesList: { id: ResumeTemplateId; name: string; desc: string }[] = [
    { id: 'professional', name: 'Professional Classic', desc: 'Balanced 2-column header layout with structured dividing lines.' },
    { id: 'ats', name: 'ATS Friendly', desc: '100% plain text formatted single-column for automated recruiter parsers.' },
    { id: 'modern', name: 'Modern Neon', desc: 'Bold dark accent header, tech badges, and contemporary layout.' },
    { id: 'minimal', name: 'Minimalist Clean', desc: 'Ultra-clean white space, elegant inline skills, minimalist aesthetic.' },
    { id: 'corporate', name: 'Executive Corporate', desc: 'Formal executive design with double borders and structured grids.' }
  ];

  // Helper function to reorder arrays
  const moveItem = <T,>(arr: T[], fromIndex: number, toIndex: number): T[] => {
    if (toIndex < 0 || toIndex >= arr.length) return arr;
    const copy = [...arr];
    const [moved] = copy.splice(fromIndex, 1);
    copy.splice(toIndex, 0, moved);
    return copy;
  };

  const sectionsList = [
    { id: 'personalInfo', name: 'Personal Information' },
    { id: 'summary', name: 'Summary' },
    { id: 'experience', name: 'Work Experience' },
    { id: 'projects', name: 'Key Projects' },
    { id: 'education', name: 'Education' },
    { id: 'skills', name: 'Skills & Tech' },
    { id: 'certificates', name: 'Certificates' },
    { id: 'achievements', name: 'Achievements' },
    { id: 'codingProfiles', name: 'Coding Profiles' },
    { id: 'languages', name: 'Languages' },
    { id: 'socialLinks', name: 'Social Links' },
    { id: 'references', name: 'References' },
    { id: 'futureGoals', name: 'Future Goals' }
  ];

  return (
    <div className="space-y-6 font-sans pb-16 print:p-0 print:m-0">
      
      {/* Top Header & Multi-Resume Switcher Bar */}
      <div className="glass-panel p-5 rounded-3xl border border-slate-800 bg-gradient-to-r from-slate-900 via-indigo-950/40 to-slate-900 print:hidden">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
          
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
                Multi-Resume System
              </span>
              <span className="text-xs font-mono text-emerald-400">
                {resumes.length} Profiles Available
              </span>
            </div>
            <h1 className="text-2xl font-black text-white tracking-tight flex items-center gap-2">
              <FileText className="w-6 h-6 text-indigo-400" />
              <span>Resume Builder Studio</span>
            </h1>
          </div>

          {/* Target Profile Switcher & Actions */}
          <div className="flex flex-wrap items-center gap-2 w-full lg:w-auto">
            <select
              value={activeResumeId}
              onChange={(e) => setActiveResume(e.target.value)}
              className="px-3 py-2 rounded-xl bg-slate-900 border border-indigo-500/40 text-xs font-bold text-white focus:outline-none focus:border-indigo-400"
            >
              {resumes.map((r) => (
                <option key={r.id} value={r.id}>
                  {r.title} ({r.targetRole}) {r.isDefault ? '⭐ Default' : ''}
                </option>
              ))}
            </select>

            <button
              onClick={() => setShowNewModal(true)}
              className="px-3 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-glow-accent transition-all"
            >
              <Plus className="w-4 h-4" />
              <span>New Target Resume</span>
            </button>

            <button
              onClick={() => duplicateResume(activeResumeId)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 border border-slate-700"
              title="Duplicate current resume profile"
            >
              <Copy className="w-4 h-4" />
            </button>

            <button
              onClick={() => syncPortfolioToResume(activeResumeId)}
              className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs font-semibold flex items-center gap-1.5"
              title="Sync latest Projects & Skills from portfolio"
            >
              <RefreshCw className="w-3.5 h-3.5 text-indigo-400" />
              <span>Sync Portfolio</span>
            </button>

            <button
              onClick={() => window.print()}
              className="px-3.5 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 shadow-lg transition-all"
            >
              <Printer className="w-4 h-4" />
              <span>Print / Save PDF</span>
            </button>
          </div>

        </div>

        {/* Workspace Navigation Tabs */}
        <div className="flex items-center gap-2 mt-4 pt-4 border-t border-slate-800/80 overflow-x-auto">
          <button
            onClick={() => setActiveTab('editor')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'editor' ? 'bg-indigo-600 text-white shadow-glow-accent' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Edit3 className="w-4 h-4" />
            <span>Section Editor</span>
          </button>

          <button
            onClick={() => setActiveTab('templates')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'templates' ? 'bg-indigo-600 text-white shadow-glow-accent' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Layout className="w-4 h-4" />
            <span>5 Layout Templates ({activeResume.templateId})</span>
          </button>

          <button
            onClick={() => setActiveTab('versions')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'versions' ? 'bg-indigo-600 text-white shadow-glow-accent' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <History className="w-4 h-4" />
            <span>Version History ({resumeVersions.filter(v => v.resumeId === activeResumeId).length})</span>
          </button>

          <button
            onClick={() => setActiveTab('export')}
            className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 ${
              activeTab === 'export' ? 'bg-indigo-600 text-white shadow-glow-accent' : 'text-slate-400 hover:bg-slate-800 hover:text-slate-200'
            }`}
          >
            <Download className="w-4 h-4" />
            <span>Multi-Format Export</span>
          </button>
        </div>
      </div>

      {/* NEW RESUME MODAL */}
      {showNewModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-panel bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-md w-full space-y-4">
            <h3 className="text-lg font-bold text-white">Create Target Resume Profile</h3>
            <p className="text-xs text-slate-400">
              Create a custom version tailored for specific roles (e.g. &quot;Software Engineer&quot;, &quot;AI Specialist&quot;, &quot;Frontend Developer&quot;).
            </p>

            <input
              type="text"
              placeholder="e.g. Senior Machine Learning Engineer"
              value={newResumeTitle}
              onChange={(e) => setNewResumeTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-indigo-500"
            />

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                onClick={() => setShowNewModal(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 text-slate-300 text-xs font-semibold hover:bg-slate-700"
              >
                Cancel
              </button>
              <button
                onClick={handleCreateNew}
                className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold hover:bg-indigo-500 shadow-glow-accent"
              >
                Create Profile
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MAIN SPLIT-VIEW CONTENT AREA */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        
        {/* LEFT PANEL: CONTROLS / EDITORS (XL: 6 Cols) */}
        <div className="xl:col-span-6 space-y-6 print:hidden">
          
          {/* TAB 1: SECTION EDITOR */}
          {activeTab === 'editor' && (
            <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-5">
              
              {/* Section Sub-Navigation Bar */}
              <div className="flex items-center justify-between pb-3 border-b border-slate-800">
                <span className="text-sm font-bold text-white">Edit Resume Sections</span>
                <span className="text-xs font-mono text-slate-400">Isolated from Public Portfolio</span>
              </div>

              {/* Navigation Pill List */}
              <div className="flex flex-wrap gap-1.5">
                {sectionsList.map((sec) => (
                  <button
                    key={sec.id}
                    onClick={() => setActiveSection(sec.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      activeSection === sec.id
                        ? 'bg-indigo-600 text-white shadow-glow-accent font-bold'
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                    }`}
                  >
                    {sec.name}
                  </button>
                ))}
              </div>

              {/* SECTION FORMS */}
              <div className="space-y-4 pt-2">
                
                {/* 1. PERSONAL INFO */}
                {activeSection === 'personalInfo' && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 mb-1 block">Full Name</label>
                        <input
                          type="text"
                          value={activeResume.personalInfo.fullName}
                          onChange={(e) => updateResume(activeResumeId, { personalInfo: { ...activeResume.personalInfo, fullName: e.target.value } })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 mb-1 block">Headline / Role Title</label>
                        <input
                          type="text"
                          value={activeResume.personalInfo.headline}
                          onChange={(e) => updateResume(activeResumeId, { personalInfo: { ...activeResume.personalInfo, headline: e.target.value } })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 mb-1 block">Email</label>
                        <input
                          type="email"
                          value={activeResume.personalInfo.email}
                          onChange={(e) => updateResume(activeResumeId, { personalInfo: { ...activeResume.personalInfo, email: e.target.value } })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 mb-1 block">Phone Number</label>
                        <input
                          type="text"
                          value={activeResume.personalInfo.phone}
                          onChange={(e) => updateResume(activeResumeId, { personalInfo: { ...activeResume.personalInfo, phone: e.target.value } })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 mb-1 block">Location</label>
                        <input
                          type="text"
                          value={activeResume.personalInfo.location}
                          onChange={(e) => updateResume(activeResumeId, { personalInfo: { ...activeResume.personalInfo, location: e.target.value } })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                        />
                      </div>
                      <div>
                        <label className="text-[11px] font-mono text-slate-400 mb-1 block">Website URL</label>
                        <input
                          type="text"
                          value={activeResume.personalInfo.website}
                          onChange={(e) => updateResume(activeResumeId, { personalInfo: { ...activeResume.personalInfo, website: e.target.value } })}
                          className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white"
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* 2. SUMMARY */}
                {activeSection === 'summary' && (
                  <div className="space-y-3">
                    <label className="text-[11px] font-mono text-slate-400 mb-1 block">Professional Summary / Objective</label>
                    <textarea
                      rows={5}
                      value={activeResume.summary}
                      onChange={(e) => updateResume(activeResumeId, { summary: e.target.value })}
                      className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white leading-relaxed"
                    />
                  </div>
                )}

                {/* 3. WORK EXPERIENCE */}
                {activeSection === 'experience' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300">Experience Items ({activeResume.experience.length})</span>
                      <button
                        onClick={() => {
                          const newItem = {
                            id: `exp_${Date.now()}`,
                            company: 'Company Name',
                            role: 'Software Engineer',
                            startDate: '2025',
                            endDate: 'Present',
                            location: 'Remote',
                            description: 'Architected microservices & frontend components.',
                            highlights: [],
                            skills: ['TypeScript', 'React']
                          };
                          updateResume(activeResumeId, { experience: [newItem, ...activeResume.experience] });
                        }}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Experience
                      </button>
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                      {activeResume.experience.map((exp, idx) => (
                        <div key={exp.id} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                            <span className="text-xs font-bold text-white">{exp.role} @ {exp.company}</span>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => {
                                  const updated = activeResume.experience.map(e => e.id === exp.id ? { ...e, hidden: !e.hidden } : e);
                                  updateResume(activeResumeId, { experience: updated });
                                }}
                                className="p-1 text-slate-400 hover:text-white"
                                title="Hide on resume"
                              >
                                {exp.hidden ? <EyeOff className="w-3.5 h-3.5 text-rose-400" /> : <Eye className="w-3.5 h-3.5 text-emerald-400" />}
                              </button>

                              <button
                                onClick={() => {
                                  const reordered = moveItem(activeResume.experience, idx, idx - 1);
                                  updateResume(activeResumeId, { experience: reordered });
                                }}
                                className="p-1 text-slate-400 hover:text-white"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => {
                                  const reordered = moveItem(activeResume.experience, idx, idx + 1);
                                  updateResume(activeResumeId, { experience: reordered });
                                }}
                                className="p-1 text-slate-400 hover:text-white"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => {
                                  const filtered = activeResume.experience.filter(e => e.id !== exp.id);
                                  updateResume(activeResumeId, { experience: filtered });
                                }}
                                className="p-1 text-rose-400 hover:text-rose-300"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <input
                              type="text"
                              value={exp.company}
                              onChange={(e) => {
                                const updated = activeResume.experience.map(item => item.id === exp.id ? { ...item, company: e.target.value } : item);
                                updateResume(activeResumeId, { experience: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Company"
                            />
                            <input
                              type="text"
                              value={exp.role}
                              onChange={(e) => {
                                const updated = activeResume.experience.map(item => item.id === exp.id ? { ...item, role: e.target.value } : item);
                                updateResume(activeResumeId, { experience: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Role"
                            />
                            <input
                              type="text"
                              value={exp.startDate}
                              onChange={(e) => {
                                const updated = activeResume.experience.map(item => item.id === exp.id ? { ...item, startDate: e.target.value } : item);
                                updateResume(activeResumeId, { experience: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Start Date"
                            />
                            <input
                              type="text"
                              value={exp.endDate}
                              onChange={(e) => {
                                const updated = activeResume.experience.map(item => item.id === exp.id ? { ...item, endDate: e.target.value } : item);
                                updateResume(activeResumeId, { experience: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="End Date"
                            />
                          </div>

                          <textarea
                            rows={2}
                            value={exp.description}
                            onChange={(e) => {
                              const updated = activeResume.experience.map(item => item.id === exp.id ? { ...item, description: e.target.value } : item);
                              updateResume(activeResumeId, { experience: updated });
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
                            placeholder="Description"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 4. KEY PROJECTS */}
                {activeSection === 'projects' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300">Resume Projects ({activeResume.projects.length})</span>
                      <button
                        onClick={() => {
                          const newItem = {
                            id: `proj_${Date.now()}`,
                            title: 'New SaaS Tool',
                            slug: 'new-saas',
                            tagline: 'High performance developer analytics tool',
                            description: 'Built with Next.js 14 & Supabase',
                            category: 'Full-Stack SaaS' as const,
                            status: 'Completed' as const,
                            progress: 100,
                            heroImage: '',
                            demoUrl: 'https://demo.com',
                            githubUrl: 'https://github.com',
                            techStack: ['Next.js', 'TypeScript', 'Tailwind'],
                            features: [],
                            timeline: '2026',
                            version: '1.0',
                            views: 100,
                            likes: 50,
                            stars: 20,
                            downloads: 10,
                            aiSummary: '',
                            futureScope: [],
                            challenges: [],
                            screenshots: [],
                            changelog: []
                          };
                          updateResume(activeResumeId, { projects: [newItem, ...activeResume.projects] });
                        }}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Project
                      </button>
                    </div>

                    <div className="space-y-3 max-h-96 overflow-y-auto pr-1">
                      {activeResume.projects.map((proj, idx) => (
                        <div key={proj.id} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                            <span className="text-xs font-bold text-white">{proj.title}</span>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => {
                                  const updated = activeResume.projects.map(p => p.id === proj.id ? { ...p, hidden: !p.hidden } : p);
                                  updateResume(activeResumeId, { projects: updated });
                                }}
                                className="p-1 text-slate-400 hover:text-white"
                              >
                                {proj.hidden ? <EyeOff className="w-3.5 h-3.5 text-rose-400" /> : <Eye className="w-3.5 h-3.5 text-emerald-400" />}
                              </button>

                              <button
                                onClick={() => {
                                  const reordered = moveItem(activeResume.projects, idx, idx - 1);
                                  updateResume(activeResumeId, { projects: reordered });
                                }}
                                className="p-1 text-slate-400 hover:text-white"
                              >
                                <ArrowUp className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => {
                                  const reordered = moveItem(activeResume.projects, idx, idx + 1);
                                  updateResume(activeResumeId, { projects: reordered });
                                }}
                                className="p-1 text-slate-400 hover:text-white"
                              >
                                <ArrowDown className="w-3.5 h-3.5" />
                              </button>

                              <button
                                onClick={() => {
                                  const filtered = activeResume.projects.filter(p => p.id !== proj.id);
                                  updateResume(activeResumeId, { projects: filtered });
                                }}
                                className="p-1 text-rose-400 hover:text-rose-300"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <input
                              type="text"
                              value={proj.title}
                              onChange={(e) => {
                                const updated = activeResume.projects.map(p => p.id === proj.id ? { ...p, title: e.target.value } : p);
                                updateResume(activeResumeId, { projects: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Project Title"
                            />
                            <input
                              type="text"
                              value={proj.tagline}
                              onChange={(e) => {
                                const updated = activeResume.projects.map(p => p.id === proj.id ? { ...p, tagline: e.target.value } : p);
                                updateResume(activeResumeId, { projects: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Tagline"
                            />
                          </div>

                          <textarea
                            rows={2}
                            value={proj.description}
                            onChange={(e) => {
                              const updated = activeResume.projects.map(p => p.id === proj.id ? { ...p, description: e.target.value } : p);
                              updateResume(activeResumeId, { projects: updated });
                            }}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-xs text-white"
                            placeholder="Description"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 5. EDUCATION */}
                {activeSection === 'education' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300">Education ({activeResume.education.length})</span>
                      <button
                        onClick={() => {
                          const newItem = {
                            id: `edu_${Date.now()}`,
                            institution: 'University Name',
                            degree: 'B.Tech',
                            fieldOfStudy: 'Computer Science',
                            startDate: '2023',
                            endDate: '2027',
                            grade: '8.8 CGPA'
                          };
                          updateResume(activeResumeId, { education: [newItem, ...activeResume.education] });
                        }}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Education
                      </button>
                    </div>

                    <div className="space-y-3">
                      {activeResume.education.map((edu, idx) => (
                        <div key={edu.id} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-2">
                          <div className="flex items-center justify-between border-b border-slate-800/80 pb-2">
                            <span className="text-xs font-bold text-white">{edu.degree} @ {edu.institution}</span>
                            <div className="flex items-center gap-1">
                              <button
                                onClick={() => {
                                  const updated = activeResume.education.map(e => e.id === edu.id ? { ...e, hidden: !e.hidden } : e);
                                  updateResume(activeResumeId, { education: updated });
                                }}
                                className="p-1 text-slate-400 hover:text-white"
                              >
                                {edu.hidden ? <EyeOff className="w-3.5 h-3.5 text-rose-400" /> : <Eye className="w-3.5 h-3.5 text-emerald-400" />}
                              </button>
                              <button
                                onClick={() => {
                                  const filtered = activeResume.education.filter(e => e.id !== edu.id);
                                  updateResume(activeResumeId, { education: filtered });
                                }}
                                className="p-1 text-rose-400 hover:text-rose-300"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </div>

                          <div className="grid grid-cols-2 gap-2 text-xs">
                            <input
                              type="text"
                              value={edu.institution}
                              onChange={(e) => {
                                const updated = activeResume.education.map(item => item.id === edu.id ? { ...item, institution: e.target.value } : item);
                                updateResume(activeResumeId, { education: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Institution"
                            />
                            <input
                              type="text"
                              value={edu.degree}
                              onChange={(e) => {
                                const updated = activeResume.education.map(item => item.id === edu.id ? { ...item, degree: e.target.value } : item);
                                updateResume(activeResumeId, { education: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Degree"
                            />
                            <input
                              type="text"
                              value={edu.fieldOfStudy}
                              onChange={(e) => {
                                const updated = activeResume.education.map(item => item.id === edu.id ? { ...item, fieldOfStudy: e.target.value } : item);
                                updateResume(activeResumeId, { education: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Field of Study"
                            />
                            <input
                              type="text"
                              value={edu.grade || ''}
                              onChange={(e) => {
                                const updated = activeResume.education.map(item => item.id === edu.id ? { ...item, grade: e.target.value } : item);
                                updateResume(activeResumeId, { education: updated });
                              }}
                              className="px-2.5 py-1.5 rounded-lg bg-slate-950 border border-slate-800 text-white"
                              placeholder="Grade / CGPA"
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 6. SKILLS */}
                {activeSection === 'skills' && (
                  <div className="space-y-4">
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-slate-300">Skills ({activeResume.skills.length})</span>
                      <button
                        onClick={() => {
                          const newItem = {
                            id: `sk_${Date.now()}`,
                            name: 'Golang',
                            category: 'Backend' as const,
                            proficiency: 85
                          };
                          updateResume(activeResumeId, { skills: [newItem, ...activeResume.skills] });
                        }}
                        className="px-3 py-1 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1"
                      >
                        <Plus className="w-3.5 h-3.5" /> Add Skill
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 max-h-96 overflow-y-auto pr-1">
                      {activeResume.skills.map((sk) => (
                        <div key={sk.id} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-2">
                          <input
                            type="text"
                            value={sk.name}
                            onChange={(e) => {
                              const updated = activeResume.skills.map(s => s.id === sk.id ? { ...s, name: e.target.value } : s);
                              updateResume(activeResumeId, { skills: updated });
                            }}
                            className="px-2 py-1 rounded bg-slate-950 border border-slate-800 text-xs text-white w-full"
                          />
                          <div className="flex items-center gap-1 shrink-0">
                            <button
                              onClick={() => {
                                const updated = activeResume.skills.map(s => s.id === sk.id ? { ...s, hidden: !s.hidden } : s);
                                updateResume(activeResumeId, { skills: updated });
                              }}
                              className="p-1 text-slate-400 hover:text-white"
                            >
                              {sk.hidden ? <EyeOff className="w-3.5 h-3.5 text-rose-400" /> : <Eye className="w-3.5 h-3.5 text-emerald-400" />}
                            </button>
                            <button
                              onClick={() => {
                                const filtered = activeResume.skills.filter(s => s.id !== sk.id);
                                updateResume(activeResumeId, { skills: filtered });
                              }}
                              className="p-1 text-rose-400 hover:text-rose-300"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* 7. OTHER SECTIONS (Certificates, Coding Profiles, Languages, etc.) */}
                {['certificates', 'achievements', 'codingProfiles', 'languages', 'socialLinks', 'references', 'futureGoals'].includes(activeSection) && (
                  <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-3">
                    <p className="text-xs text-slate-300 font-bold capitalize">{activeSection} Management</p>
                    <p className="text-[11px] text-slate-400">
                      All items imported for {activeSection} are synced to this resume. Use visibility toggles and reordering to customize this view.
                    </p>
                    <button
                      onClick={() => syncPortfolioToResume(activeResumeId)}
                      className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold flex items-center gap-1.5"
                    >
                      <RefreshCw className="w-3.5 h-3.5" /> Re-sync {activeSection} from store
                    </button>
                  </div>
                )}

              </div>
            </div>
          )}

          {/* TAB 2: TEMPLATE SELECTOR */}
          {activeTab === 'templates' && (
            <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white">Select PDF & Print Template</h3>
              <p className="text-xs text-slate-400">
                Choose from 5 clean, recruiter-approved templates. Live preview updates instantly on the right.
              </p>

              <div className="space-y-2.5">
                {templatesList.map((tpl) => (
                  <div
                    key={tpl.id}
                    onClick={() => updateResume(activeResumeId, { templateId: tpl.id })}
                    className={`p-4 rounded-2xl border cursor-pointer transition-all ${
                      activeResume.templateId === tpl.id
                        ? 'bg-indigo-600/20 border-indigo-500 text-white shadow-glow-accent'
                        : 'bg-slate-900/60 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-1">
                      <span className="font-bold text-xs text-white">{tpl.name}</span>
                      {activeResume.templateId === tpl.id && (
                        <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-indigo-500 text-white font-bold">
                          Active Template
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-400">{tpl.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 3: VERSION HISTORY */}
          {activeTab === 'versions' && (
            <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold text-white">Saved Version History</h3>
                <button
                  onClick={() => {
                    saveResumeVersion(activeResumeId, versionNote || undefined);
                    setVersionNote('');
                  }}
                  className="px-3 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5"
                >
                  <Save className="w-3.5 h-3.5" /> Save Snapshot
                </button>
              </div>

              <input
                type="text"
                placeholder="Optional version label (e.g. v1.2 - Added LeetCode Knight rank)"
                value={versionNote}
                onChange={(e) => setVersionNote(e.target.value)}
                className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder-slate-500"
              />

              <div className="space-y-2.5 max-h-80 overflow-y-auto pr-1 pt-2">
                {resumeVersions.filter(v => v.resumeId === activeResumeId).map((v) => (
                  <div key={v.id} className="p-3 rounded-2xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-3">
                    <div>
                      <span className="text-xs font-bold text-white block">{v.versionName}</span>
                      <span className="text-[10px] font-mono text-slate-400">{new Date(v.timestamp).toLocaleString()}</span>
                    </div>

                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        onClick={() => restoreResumeVersion(v.id)}
                        className="px-2.5 py-1 rounded-lg bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold hover:bg-emerald-500/30"
                      >
                        Restore
                      </button>
                      <button
                        onClick={() => deleteResumeVersion(v.id)}
                        className="p-1 text-rose-400 hover:text-rose-300"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* TAB 4: EXPORT */}
          {activeTab === 'export' && (
            <div className="glass-panel p-5 rounded-3xl border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white">Multi-Format Export Engine</h3>
              <p className="text-xs text-slate-400">
                Export your active resume in any format for recruiters, applications, or personal archives.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
                <button
                  onClick={() => window.print()}
                  className="p-4 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold text-xs flex flex-col items-start gap-1 shadow-lg hover:opacity-90"
                >
                  <Printer className="w-5 h-5" />
                  <span>Download Print PDF</span>
                  <span className="text-[10px] font-normal opacity-80">Full high resolution vector PDF</span>
                </button>

                <button
                  onClick={handleExportHTML}
                  className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex flex-col items-start gap-1 border border-slate-700"
                >
                  <Code className="w-5 h-5 text-indigo-400" />
                  <span>Export HTML File</span>
                  <span className="text-[10px] font-normal text-slate-400">Standalone HTML web document</span>
                </button>

                <button
                  onClick={handleExportMarkdown}
                  className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex flex-col items-start gap-1 border border-slate-700"
                >
                  <FileCode className="w-5 h-5 text-purple-400" />
                  <span>Export Markdown</span>
                  <span className="text-[10px] font-normal text-slate-400">Clean GitHub-flavored markdown</span>
                </button>

                <button
                  onClick={handleExportJSON}
                  className="p-4 rounded-2xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs flex flex-col items-start gap-1 border border-slate-700"
                >
                  <Layers className="w-5 h-5 text-cyan-400" />
                  <span>Export Raw JSON</span>
                  <span className="text-[10px] font-normal text-slate-400">Structured data backup</span>
                </button>
              </div>
            </div>
          )}

        </div>

        {/* RIGHT PANEL: REAL-TIME LIVE PREVIEW (XL: 6 Cols) */}
        <div className="xl:col-span-6 space-y-4">
          <div className="flex items-center justify-between print:hidden">
            <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Eye className="w-3.5 h-3.5 text-emerald-400" /> Live Instant Preview
            </span>
            <span className="text-[11px] font-mono text-indigo-400 bg-indigo-500/10 px-2.5 py-0.5 rounded-full border border-indigo-500/20">
              Template: {activeResume.templateId}
            </span>
          </div>

          <div className="w-full bg-slate-900/60 p-4 rounded-3xl border border-slate-800 min-h-[700px] overflow-x-auto">
            <ResumeTemplates resume={activeResume} previewMode={true} />
          </div>
        </div>

      </div>

    </div>
  );
}
