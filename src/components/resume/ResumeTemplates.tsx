'use client';

import React from 'react';
import { ResumeProfile, ResumeTemplateId } from '@/lib/types';
import { Mail, Phone, MapPin, Globe, Github, Linkedin, Twitter, ExternalLink } from 'lucide-react';

interface ResumeTemplatesProps {
  resume: ResumeProfile;
  templateId?: ResumeTemplateId;
  previewMode?: boolean;
}

export const ResumeTemplates: React.FC<ResumeTemplatesProps> = ({
  resume,
  templateId = resume.templateId || 'professional',
  previewMode = false
}) => {
  const {
    personalInfo,
    summary,
    experience = [],
    education = [],
    projects = [],
    skills = [],
    certificates = [],
    achievements = [],
    codingProfiles = [],
    languages = [],
    socialLinks = [],
    references = [],
    futureGoals = [],
    sectionOrder = []
  } = resume;

  // Filter out hidden items
  const visibleExp = experience.filter(e => !e.hidden);
  const visibleEdu = education.filter(e => !e.hidden);
  const visibleProjects = projects.filter(p => !p.hidden);
  const visibleSkills = skills.filter(s => !s.hidden);
  const visibleCerts = certificates.filter(c => !c.hidden);
  const visibleAch = achievements.filter(a => !a.hidden);
  const visibleCoding = codingProfiles.filter(c => !c.hidden);
  const visibleLang = languages.filter(l => !l.hidden);
  const visibleRef = references.filter(r => !r.hidden);
  const visibleGoals = futureGoals.filter(g => !g.hidden);

  const containerClasses = previewMode 
    ? "w-full max-w-[850px] mx-auto bg-white text-slate-900 shadow-2xl rounded-xl p-8 font-sans transition-all text-xs" 
    : "w-full bg-white text-slate-900 p-8 font-sans text-xs print:p-0 print:shadow-none";

  // Helper section renderer
  const renderSection = (sectionKey: string) => {
    switch (sectionKey) {
      case 'summary':
        if (!summary && !personalInfo?.summary) return null;
        return (
          <div key="summary" className="mb-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Professional Summary
            </h3>
            <p className="text-slate-700 leading-relaxed">{summary || personalInfo.summary}</p>
          </div>
        );

      case 'experience':
        if (visibleExp.length === 0) return null;
        return (
          <div key="experience" className="mb-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Work Experience
            </h3>
            <div className="space-y-3">
              {visibleExp.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline font-bold text-slate-900">
                    <span>{exp.role} — <span className="text-indigo-900 font-semibold">{exp.company}</span></span>
                    <span className="text-[11px] font-mono text-slate-600">{exp.startDate} – {exp.endDate}</span>
                  </div>
                  {exp.location && <div className="text-[11px] text-slate-500 italic mb-1">{exp.location}</div>}
                  <p className="text-slate-700 mt-1">{exp.description}</p>
                  {exp.highlights && exp.highlights.length > 0 && (
                    <ul className="list-disc list-inside text-slate-700 mt-1 space-y-0.5 pl-1">
                      {exp.highlights.map((h, i) => (
                        <li key={i}>{h}</li>
                      ))}
                    </ul>
                  )}
                  {exp.skills && exp.skills.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1.5">
                      {exp.skills.map((s, i) => (
                        <span key={i} className="px-1.5 py-0.5 rounded bg-slate-100 border border-slate-200 text-[10px] font-mono text-slate-700">
                          {s}
                        </span>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'projects':
        if (visibleProjects.length === 0) return null;
        return (
          <div key="projects" className="mb-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Key Projects
            </h3>
            <div className="space-y-3">
              {visibleProjects.map((p) => (
                <div key={p.id}>
                  <div className="flex justify-between items-baseline font-bold text-slate-900">
                    <span className="flex items-center gap-1.5">
                      <span>{p.title}</span>
                      {p.demoUrl && (
                        <a href={p.demoUrl} target="_blank" rel="noreferrer" className="text-indigo-600 text-[11px] hover:underline flex items-center gap-0.5 font-mono">
                          [Link]
                        </a>
                      )}
                    </span>
                    <span className="text-[11px] font-mono text-slate-500">{p.category}</span>
                  </div>
                  <p className="text-slate-700 mt-0.5">{p.tagline || p.description}</p>
                  {p.techStack && p.techStack.length > 0 && (
                    <div className="flex flex-wrap gap-1 mt-1 font-mono text-[10px] text-indigo-900">
                      <strong>Tech Stack:</strong> {p.techStack.join(', ')}
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        );

      case 'education':
        if (visibleEdu.length === 0) return null;
        return (
          <div key="education" className="mb-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Education
            </h3>
            <div className="space-y-2">
              {visibleEdu.map((edu) => (
                <div key={edu.id} className="flex justify-between items-start">
                  <div>
                    <div className="font-bold text-slate-900">{edu.degree} in {edu.fieldOfStudy}</div>
                    <div className="text-slate-700">{edu.institution} {edu.grade ? `(${edu.grade})` : ''}</div>
                  </div>
                  <span className="text-[11px] font-mono text-slate-600">{edu.startDate} – {edu.endDate}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'skills':
        if (visibleSkills.length === 0) return null;
        return (
          <div key="skills" className="mb-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Skills & Technical Expertise
            </h3>
            <div className="flex flex-wrap gap-1.5">
              {visibleSkills.map((sk) => (
                <span key={sk.id} className="px-2 py-0.5 rounded bg-slate-100 border border-slate-300 text-slate-800 text-[11px] font-medium">
                  {sk.name} {sk.proficiency ? `(${sk.proficiency}%)` : ''}
                </span>
              ))}
            </div>
          </div>
        );

      case 'certificates':
        if (visibleCerts.length === 0) return null;
        return (
          <div key="certificates" className="mb-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Certifications & Badges
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {visibleCerts.map((c) => (
                <div key={c.id} className="text-slate-800">
                  <div className="font-bold text-slate-900">{c.title}</div>
                  <div className="text-[11px] text-slate-600">{c.issuer} — {c.issueDate}</div>
                </div>
              ))}
            </div>
          </div>
        );

      case 'achievements':
        if (visibleAch.length === 0) return null;
        return (
          <div key="achievements" className="mb-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Achievements & Honors
            </h3>
            <div className="space-y-1.5">
              {visibleAch.map((a) => (
                <div key={a.id} className="flex justify-between items-start">
                  <div>
                    <strong className="text-slate-900">{a.title}</strong>: <span className="text-slate-700">{a.description}</span>
                  </div>
                  <span className="text-[11px] font-mono text-slate-500 shrink-0 ml-2">{a.date}</span>
                </div>
              ))}
            </div>
          </div>
        );

      case 'codingProfiles':
        if (visibleCoding.length === 0) return null;
        return (
          <div key="codingProfiles" className="mb-5">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Competitive Coding Profiles
            </h3>
            <div className="flex flex-wrap gap-3 font-mono text-[11px]">
              {visibleCoding.map((cp) => (
                <div key={cp.id} className="p-1.5 rounded bg-slate-50 border border-slate-200">
                  <strong className="text-indigo-900">{cp.platform}:</strong> @{cp.username} {cp.rating ? `(${cp.rating} rating)` : ''} {cp.rank ? `[${cp.rank}]` : ''}
                </div>
              ))}
            </div>
          </div>
        );

      case 'languages':
        if (visibleLang.length === 0) return null;
        return (
          <div key="languages" className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Languages
            </h3>
            <div className="flex flex-wrap gap-3 text-slate-800">
              {visibleLang.map((l) => (
                <span key={l.id}><strong>{l.language}:</strong> {l.proficiency}</span>
              ))}
            </div>
          </div>
        );

      case 'references':
        if (visibleRef.length === 0) return null;
        return (
          <div key="references" className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              References
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-slate-800">
              {visibleRef.map((r) => (
                <div key={r.id}>
                  <div className="font-bold">{r.name}</div>
                  <div className="text-[11px] text-slate-600">{r.role}, {r.company}</div>
                  {r.email && <div className="text-[11px] font-mono text-indigo-600">{r.email}</div>}
                </div>
              ))}
            </div>
          </div>
        );

      case 'futureGoals':
        if (visibleGoals.length === 0) return null;
        return (
          <div key="futureGoals" className="mb-4">
            <h3 className="text-sm font-bold uppercase tracking-wider text-indigo-950 border-b border-slate-300 pb-1 mb-2">
              Future Objectives & Milestones
            </h3>
            <div className="space-y-1 text-slate-800">
              {visibleGoals.map((g) => (
                <div key={g.id} className="flex justify-between items-center text-[11px]">
                  <span>• {g.title}</span>
                  <span className="font-mono text-indigo-700">Target: {g.targetDate} ({g.status})</span>
                </div>
              ))}
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  const defaultOrder = [
    'summary',
    'experience',
    'projects',
    'education',
    'skills',
    'certificates',
    'achievements',
    'codingProfiles',
    'languages',
    'futureGoals',
    'references'
  ];

  const activeOrder = sectionOrder.length > 0 ? sectionOrder : defaultOrder;

  // ----------------------------------------------------
  // TEMPLATE 1: PROFESSIONAL TEMPLATE
  // ----------------------------------------------------
  if (templateId === 'professional') {
    return (
      <div className={containerClasses}>
        {/* Header */}
        <div className="border-b-2 border-indigo-900 pb-4 mb-5 flex flex-col md:flex-row justify-between items-start md:items-end gap-2">
          <div>
            <h1 className="text-2xl font-extrabold tracking-tight text-slate-900 uppercase">{personalInfo?.fullName}</h1>
            <p className="text-indigo-800 font-semibold text-sm mt-0.5">{personalInfo?.headline}</p>
          </div>
          <div className="text-[11px] font-mono space-y-0.5 text-slate-600 text-left md:text-right">
            <div>{personalInfo?.email} | {personalInfo?.phone}</div>
            <div>{personalInfo?.location} | {personalInfo?.website}</div>
            <div className="text-indigo-700">github.com/{personalInfo?.github} | linkedin.com/in/{personalInfo?.linkedin}</div>
          </div>
        </div>

        {/* Dynamic Sections */}
        {activeOrder.map(sectionKey => renderSection(sectionKey))}
      </div>
    );
  }

  // ----------------------------------------------------
  // TEMPLATE 2: ATS FRIENDLY TEMPLATE (Pure 1-column, plain format)
  // ----------------------------------------------------
  if (templateId === 'ats') {
    return (
      <div className={`${containerClasses} font-serif max-w-[800px]`}>
        <div className="text-center border-b border-black pb-3 mb-4">
          <h1 className="text-xl font-bold text-black uppercase tracking-wide">{personalInfo?.fullName}</h1>
          <p className="text-xs text-black font-sans mt-0.5">{personalInfo?.headline}</p>
          <p className="text-[11px] text-black font-sans mt-1">
            {personalInfo?.location} • {personalInfo?.phone} • {personalInfo?.email} • {personalInfo?.website}
          </p>
        </div>

        {activeOrder.map(sectionKey => renderSection(sectionKey))}
      </div>
    );
  }

  // ----------------------------------------------------
  // TEMPLATE 3: MODERN TEMPLATE (Accented headers, badges)
  // ----------------------------------------------------
  if (templateId === 'modern') {
    return (
      <div className={containerClasses}>
        <div className="bg-slate-900 text-white -m-8 p-6 mb-6 rounded-t-xl print:m-0 print:p-4 print:bg-white print:text-black">
          <h1 className="text-2xl font-black tracking-tight text-white">{personalInfo?.fullName}</h1>
          <p className="text-indigo-400 font-semibold text-sm mt-0.5">{personalInfo?.headline}</p>
          <div className="flex flex-wrap gap-4 text-[11px] font-mono text-slate-300 mt-3 pt-3 border-t border-slate-800">
            <span>📧 {personalInfo?.email}</span>
            <span>📞 {personalInfo?.phone}</span>
            <span>📍 {personalInfo?.location}</span>
            <span>🌐 {personalInfo?.website}</span>
          </div>
        </div>

        {activeOrder.map(sectionKey => renderSection(sectionKey))}
      </div>
    );
  }

  // ----------------------------------------------------
  // TEMPLATE 4: MINIMAL TEMPLATE (Ultra clean, sleek)
  // ----------------------------------------------------
  if (templateId === 'minimal') {
    return (
      <div className={containerClasses}>
        <div className="mb-6">
          <h1 className="text-3xl font-light tracking-tight text-slate-900">{personalInfo?.fullName}</h1>
          <p className="text-indigo-600 font-medium text-xs tracking-widest uppercase mt-1">{personalInfo?.headline}</p>
          <div className="text-[11px] font-mono text-slate-500 mt-2 flex flex-wrap gap-3">
            <span>{personalInfo?.email}</span>
            <span>•</span>
            <span>{personalInfo?.phone}</span>
            <span>•</span>
            <span>{personalInfo?.location}</span>
          </div>
        </div>

        {activeOrder.map(sectionKey => renderSection(sectionKey))}
      </div>
    );
  }

  // ----------------------------------------------------
  // TEMPLATE 5: CORPORATE TEMPLATE (Executive borders, formal)
  // ----------------------------------------------------
  return (
    <div className={containerClasses}>
      <div className="border-4 border-slate-900 p-4 mb-6">
        <h1 className="text-2xl font-extrabold text-slate-900 uppercase tracking-wider">{personalInfo?.fullName}</h1>
        <p className="text-slate-700 font-bold text-xs uppercase tracking-wider mt-0.5">{personalInfo?.headline}</p>
        <div className="text-[10px] font-mono text-slate-600 mt-2 pt-2 border-t border-slate-300 flex justify-between">
          <span>{personalInfo?.location} | {personalInfo?.phone}</span>
          <span>{personalInfo?.email} | {personalInfo?.website}</span>
        </div>
      </div>

      {activeOrder.map(sectionKey => renderSection(sectionKey))}
    </div>
  );
};
