'use client';

import React, { useState } from 'react';
import { useDeveloperStore } from '@/lib/store/useDeveloperStore';
import { 
  ShieldCheck, 
  Plus, 
  Trash2, 
  User, 
  FolderPlus, 
  BookOpen, 
  Award, 
  Briefcase, 
  GraduationCap, 
  Share2, 
  Search,
  Eye,
  EyeOff,
  RefreshCw,
  Layers
} from 'lucide-react';
import { ProjectItem, SkillItem, CertificateItem, BlogItem, ExperienceItem, EducationItem } from '@/lib/types';

export default function AdminCMSPage() {
  const { 
    user, 
    updateUserProfile, 
    projects, addProject, deleteProject,
    skills, addSkill, deleteSkill,
    certificates, addCertificate, deleteCertificate,
    blogs, addBlog, deleteBlog,
    experience, addExperience, deleteExperience,
    education, addEducation, deleteEducation,
    socialLinks, addSocialLink, deleteSocialLink,
    resetToDefaults
  } = useDeveloperStore();

  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'skills' | 'certs' | 'blogs' | 'exp'>('profile');
  const [searchQuery, setSearchQuery] = useState('');

  // Form states for profile
  const [name, setName] = useState(user.name);
  const [title, setTitle] = useState(user.title);
  const [status, setStatus] = useState(user.currentStatus);
  const [nowBuilding, setNowBuilding] = useState(user.nowBuilding);

  // New item input states
  const [newSkillName, setNewSkillName] = useState('');
  const [newSkillCat, setNewSkillCat] = useState<'Frontend' | 'Backend' | 'Database' | 'AI / ML' | 'DevOps'>('Frontend');

  const [newProjTitle, setNewProjTitle] = useState('');
  const [newProjTagline, setNewProjTagline] = useState('');
  const [newProjTech, setNewProjTech] = useState('Next.js, TypeScript');

  const [newCertTitle, setNewCertTitle] = useState('');
  const [newCertIssuer, setNewCertIssuer] = useState('');

  const [newBlogTitle, setNewBlogTitle] = useState('');
  const [newBlogSummary, setNewBlogSummary] = useState('');

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    updateUserProfile({ name, title, currentStatus: status as any, nowBuilding });
    alert('Developer Profile updated successfully in DevOS CMS!');
  };

  const handleAddSkill = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newSkillName) return;
    addSkill({ id: `sk_${Date.now()}`, name: newSkillName, category: newSkillCat, proficiency: 85 });
    setNewSkillName('');
  };

  const handleAddProject = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProjTitle) return;
    const proj: ProjectItem = {
      id: `p_${Date.now()}`,
      title: newProjTitle,
      slug: newProjTitle.toLowerCase().replace(/\s+/g, '-'),
      tagline: newProjTagline || 'Custom built SaaS project',
      description: 'Added via DevOS Visual CMS Admin Panel.',
      category: 'Full-Stack SaaS',
      status: 'Development',
      progress: 60,
      heroImage: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000',
      demoUrl: 'https://demo.vercel.app',
      githubUrl: 'https://github.com',
      techStack: newProjTech.split(',').map(t => t.trim()),
      features: ['API route handlers', 'CMS sync'],
      timeline: '2 Weeks',
      version: 'v1.0.0',
      views: 45,
      likes: 12,
      stars: 6,
      downloads: 2,
      aiSummary: 'CMS published project.',
      futureScope: ['Deploy to Vercel'],
      challenges: ['State management'],
      screenshots: [],
      changelog: [{ version: 'v1.0.0', date: new Date().toISOString().split('T')[0], changes: ['Initial release'] }]
    };
    addProject(proj);
    setNewProjTitle('');
    setNewProjTagline('');
  };

  const handleAddCert = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCertTitle) return;
    addCertificate({
      id: `c_${Date.now()}`,
      title: newCertTitle,
      issuer: newCertIssuer || 'Self Verified',
      issueDate: new Date().toISOString().split('T')[0],
      credentialUrl: 'https://credential.net'
    });
    setNewCertTitle('');
    setNewCertIssuer('');
  };

  const handleAddBlog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newBlogTitle) return;
    addBlog({
      id: `b_${Date.now()}`,
      title: newBlogTitle,
      slug: newBlogTitle.toLowerCase().replace(/\s+/g, '-'),
      summary: newBlogSummary || 'Technical article on software architecture.',
      publishedDate: new Date().toISOString().split('T')[0],
      readTime: '5 min read',
      platform: 'Dev.to',
      url: 'https://dev.to',
      tags: ['Development', 'Architecture'],
      views: 120
    });
    setNewBlogTitle('');
    setNewBlogSummary('');
  };

  return (
    <div className="space-y-6 font-sans">
      
      {/* Header */}
      <div className="glass-panel p-6 rounded-3xl border border-indigo-500/30 bg-gradient-to-r from-slate-900 via-indigo-950/30 to-slate-900 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-6 h-6 text-indigo-400" />
            <h1 className="text-2xl font-black text-white">Visual Portfolio CMS & Admin Panel</h1>
          </div>
          <p className="text-xs text-slate-300 mt-1">
            No coding required. Manage your profile, projects, skills, certificates, experience, and blogs directly from your private dashboard.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              if (confirm('Reset all CMS data back to initial defaults?')) {
                resetToDefaults();
                if (typeof window !== 'undefined') localStorage.removeItem('dev-os-store-v1');
                alert('CMS state reset to defaults!');
              }
            }}
            className="px-3.5 py-1.5 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 text-rose-400 border border-rose-500/20 text-xs font-mono font-bold"
          >
            Reset All Data
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap items-center gap-2 border-b border-slate-800 pb-2">
        {[
          { id: 'profile', name: 'Profile & Status', icon: User },
          { id: 'projects', name: `Projects (${projects.length})`, icon: FolderPlus },
          { id: 'skills', name: `Skills (${skills.length})`, icon: Layers },
          { id: 'certs', name: `Certificates (${certificates.length})`, icon: Award },
          { id: 'blogs', name: `Blogs (${blogs.length})`, icon: BookOpen },
          { id: 'exp', name: `Experience (${experience.length})`, icon: Briefcase }
        ].map((t) => {
          const Icon = t.icon;
          return (
            <button
              key={t.id}
              onClick={() => setActiveTab(t.id as any)}
              className={`px-4 py-2 rounded-xl text-xs font-semibold flex items-center gap-1.5 transition-all ${
                activeTab === t.id ? 'bg-indigo-600 text-white shadow-glow-accent' : 'text-slate-400 hover:text-white bg-slate-900/40 border border-slate-800'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span>{t.name}</span>
            </button>
          );
        })}
      </div>

      {/* Search Bar for CMS Management */}
      <div className="relative max-w-md">
        <Search className="w-4 h-4 text-slate-400 absolute left-3 top-2.5" />
        <input
          type="text"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
          placeholder="Search items in CMS..."
          className="w-full pl-9 pr-4 py-2 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder-slate-500"
        />
      </div>

      {/* Tab 1: Profile & Status */}
      {activeTab === 'profile' && (
        <form onSubmit={handleSaveProfile} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-2xl">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <User className="w-4 h-4 text-indigo-400" />
            <span>Developer Profile Info</span>
          </h2>

          <div className="space-y-3 text-xs">
            <div>
              <label className="text-slate-400 block mb-1">Developer Full Name</label>
              <input type="text" value={name} onChange={(e) => setName(e.target.value)} className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Title / Headline</label>
              <input type="text" value={title} onChange={(e) => setTitle(e.target.value)} className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Live Status Badge</label>
              <select value={status} onChange={(e) => setStatus(e.target.value as any)} className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white">
                <option value="Open to Work">Open to Work</option>
                <option value="Building Startup">Building Startup</option>
                <option value="Available for Freelance">Available for Freelance</option>
                <option value="Learning AI">Learning AI</option>
              </select>
            </div>

            <div>
              <label className="text-slate-400 block mb-1">Now Building</label>
              <input type="text" value={nowBuilding} onChange={(e) => setNowBuilding(e.target.value)} className="w-full px-3.5 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono" />
            </div>
          </div>

          <button type="submit" className="px-5 py-2.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs shadow-glow-accent">
            Save Profile Updates
          </button>
        </form>
      )}

      {/* Tab 2: Projects */}
      {activeTab === 'projects' && (
        <div className="space-y-6">
          <form onSubmit={handleAddProject} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4">
            <h2 className="text-base font-bold text-white flex items-center gap-2">
              <Plus className="w-4 h-4 text-purple-400" />
              <span>Add SaaS Project</span>
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
              <input type="text" value={newProjTitle} onChange={(e) => setNewProjTitle(e.target.value)} placeholder="Project Title" required className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
              <input type="text" value={newProjTagline} onChange={(e) => setNewProjTagline(e.target.value)} placeholder="Tagline" className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
              <input type="text" value={newProjTech} onChange={(e) => setNewProjTech(e.target.value)} placeholder="Tech Stack (comma separated)" className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white font-mono" />
            </div>

            <button type="submit" className="px-4 py-2 rounded-xl bg-purple-600 text-white text-xs font-bold">
              Publish Project
            </button>
          </form>

          <div className="space-y-2">
            {projects.filter(p => p.title.toLowerCase().includes(searchQuery.toLowerCase())).map((p) => (
              <div key={p.id} className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white text-sm">{p.title}</span>
                  <p className="text-slate-400 mt-0.5">{p.tagline}</p>
                </div>
                <button onClick={() => deleteProject(p.id)} className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 3: Skills */}
      {activeTab === 'skills' && (
        <div className="space-y-6">
          <form onSubmit={handleAddSkill} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-xl">
            <h2 className="text-base font-bold text-white">Add New Skill</h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <input type="text" value={newSkillName} onChange={(e) => setNewSkillName(e.target.value)} placeholder="Skill Name (e.g. Go, GraphQL)" required className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
              <select value={newSkillCat} onChange={(e) => setNewSkillCat(e.target.value as any)} className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white">
                <option value="Frontend">Frontend</option>
                <option value="Backend">Backend</option>
                <option value="Database">Database</option>
                <option value="AI / ML">AI / ML</option>
                <option value="DevOps">DevOps</option>
              </select>
            </div>
            <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Add Skill</button>
          </form>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
            {skills.filter(s => s.name.toLowerCase().includes(searchQuery.toLowerCase())).map((s) => (
              <div key={s.id} className="glass-panel p-3.5 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white">{s.name}</span>
                  <span className="text-[10px] font-mono text-indigo-400 block">{s.category} ({s.proficiency}%)</span>
                </div>
                <button onClick={() => deleteSkill(s.id)} className="p-1.5 rounded-lg bg-rose-500/10 text-rose-400">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 4: Certificates */}
      {activeTab === 'certs' && (
        <div className="space-y-6">
          <form onSubmit={handleAddCert} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-xl">
            <h2 className="text-base font-bold text-white">Add Certificate</h2>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <input type="text" value={newCertTitle} onChange={(e) => setNewCertTitle(e.target.value)} placeholder="Certificate Title" required className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
              <input type="text" value={newCertIssuer} onChange={(e) => setNewCertIssuer(e.target.value)} placeholder="Issuer (AWS, Meta, etc)" className="px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
            </div>
            <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Add Certificate</button>
          </form>

          <div className="space-y-2">
            {certificates.filter(c => c.title.toLowerCase().includes(searchQuery.toLowerCase())).map((c) => (
              <div key={c.id} className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white text-sm">{c.title}</span>
                  <p className="text-slate-400 mt-0.5">{c.issuer} — {c.issueDate}</p>
                </div>
                <button onClick={() => deleteCertificate(c.id)} className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 5: Blogs */}
      {activeTab === 'blogs' && (
        <div className="space-y-6">
          <form onSubmit={handleAddBlog} className="glass-panel p-6 rounded-3xl border border-slate-800 space-y-4 max-w-xl">
            <h2 className="text-base font-bold text-white">Publish Blog Article</h2>
            <div className="space-y-3 text-xs">
              <input type="text" value={newBlogTitle} onChange={(e) => setNewBlogTitle(e.target.value)} placeholder="Article Title" required className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
              <input type="text" value={newBlogSummary} onChange={(e) => setNewBlogSummary(e.target.value)} placeholder="Brief Summary" className="w-full px-3 py-2 rounded-xl bg-slate-950 border border-slate-800 text-white" />
            </div>
            <button type="submit" className="px-4 py-2 rounded-xl bg-indigo-600 text-white text-xs font-bold">Publish Article</button>
          </form>

          <div className="space-y-2">
            {blogs.filter(b => b.title.toLowerCase().includes(searchQuery.toLowerCase())).map((b) => (
              <div key={b.id} className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
                <div>
                  <span className="font-bold text-white text-sm">{b.title}</span>
                  <p className="text-slate-400 mt-0.5">{b.platform} — {b.publishedDate}</p>
                </div>
                <button onClick={() => deleteBlog(b.id)} className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Tab 6: Experience */}
      {activeTab === 'exp' && (
        <div className="space-y-4">
          {experience.map((e) => (
            <div key={e.id} className="glass-panel p-4 rounded-2xl border border-slate-800 flex items-center justify-between text-xs">
              <div>
                <span className="font-bold text-white text-sm">{e.role} at {e.company}</span>
                <p className="text-slate-400 mt-0.5">{e.startDate} – {e.endDate} ({e.location})</p>
              </div>
              <button onClick={() => deleteExperience(e.id)} className="p-2 rounded-xl bg-rose-500/10 text-rose-400">
                <Trash2 className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
