import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { 
  UserProfile, 
  ConnectorPlatform, 
  ContestEvent, 
  ProjectItem, 
  CodingStats, 
  GithubAnalytics, 
  AICareerRecommendation,
  SkillGapItem,
  LearningItem,
  AchievementBadge,
  TimelineEvent,
  KnowledgeNode,
  SystemNotification,
  ThemeMode,
  AccentColor,
  PlatformId,
  SkillItem,
  CertificateItem,
  BlogItem,
  ExperienceItem,
  EducationItem,
  AchievementItem,
  SocialLinkItem,
  ResumeProfile,
  ResumeVersion,
  ResumeTemplateId
} from '../types';

import { 
  INITIAL_USER, 
  INITIAL_CONNECTORS, 
  INITIAL_CONTESTS, 
  INITIAL_PROJECTS, 
  INITIAL_CODING_STATS, 
  INITIAL_GITHUB_ANALYTICS, 
  INITIAL_AI_RECOMMENDATIONS, 
  INITIAL_SKILL_GAPS, 
  INITIAL_LEARNING_ITEMS, 
  INITIAL_ACHIEVEMENTS, 
  INITIAL_TIMELINE, 
  INITIAL_KNOWLEDGE_NODES, 
  INITIAL_NOTIFICATIONS,
  INITIAL_SKILLS,
  INITIAL_CERTIFICATES,
  INITIAL_BLOGS,
  INITIAL_EXPERIENCE,
  INITIAL_EDUCATION,
  INITIAL_SOCIAL_LINKS,
  INITIAL_RESUMES
} from '../data/mockDeveloperData';


import { signInWithGoogle, signOutSupabase } from '../supabaseClient';

interface DashboardWidgetConfig {
  id: string;
  name: string;
  visible: boolean;
}

interface DeveloperStore {
  // Theme & Customization
  theme: ThemeMode;
  accentColor: AccentColor;
  setTheme: (theme: ThemeMode) => void;
  setAccentColor: (color: AccentColor) => void;

  // Auth State
  isAuthenticated: boolean;
  user: UserProfile;
  loginAsDemo: () => void;
  loginWithGoogle: () => Promise<void>;
  loginWithEmail: (email: string, name?: string) => void;
  logout: () => void;
  updateUserProfile: (updates: Partial<UserProfile>) => void;

  // Widgets configuration
  widgets: DashboardWidgetConfig[];
  toggleWidget: (id: string) => void;

  // Platform Connectors
  connectors: ConnectorPlatform[];
  toggleConnectorStatus: (id: PlatformId, username?: string) => void;
  syncConnector: (id: PlatformId) => void;

  // Contests & Events
  contests: ContestEvent[];
  toggleContestRegistration: (id: string) => void;
  toggleContestReminder: (id: string) => void;
  addContest: (contest: ContestEvent) => void;

  // Projects CMS
  projects: ProjectItem[];
  addProject: (project: ProjectItem) => void;
  updateProject: (id: string, updates: Partial<ProjectItem>) => void;
  deleteProject: (id: string) => void;

  // Skills CMS
  skills: SkillItem[];
  addSkill: (skill: SkillItem) => void;
  deleteSkill: (id: string) => void;

  // Certificates CMS
  certificates: CertificateItem[];
  addCertificate: (cert: CertificateItem) => void;
  deleteCertificate: (id: string) => void;

  // Blogs CMS
  blogs: BlogItem[];
  addBlog: (blog: BlogItem) => void;
  deleteBlog: (id: string) => void;

  // Experience & Education CMS
  experience: ExperienceItem[];
  addExperience: (exp: ExperienceItem) => void;
  deleteExperience: (id: string) => void;

  education: EducationItem[];
  addEducation: (edu: EducationItem) => void;
  deleteEducation: (id: string) => void;

  // Social Links CMS
  socialLinks: SocialLinkItem[];
  addSocialLink: (link: SocialLinkItem) => void;
  deleteSocialLink: (id: string) => void;

  // Coding & GitHub Stats
  codingStats: CodingStats;
  githubAnalytics: GithubAnalytics;

  // AI & Learning
  aiRecommendations: AICareerRecommendation[];
  skillGaps: SkillGapItem[];
  learningItems: LearningItem[];
  updateLearningProgress: (id: string, progress: number) => void;

  // Achievements & Timeline
  achievements: AchievementBadge[];
  timeline: TimelineEvent[];
  addTimelineEvent: (event: TimelineEvent) => void;

  // Knowledge Nodes
  knowledgeNodes: KnowledgeNode[];

  // System Notifications
  notifications: SystemNotification[];
  markNotificationRead: (id: string) => void;
  clearAllNotifications: () => void;

  // Resume Builder CMS & Management
  resumes: ResumeProfile[];
  activeResumeId: string;
  resumeVersions: ResumeVersion[];
  createResume: (title: string, targetRole?: string, templateId?: ResumeTemplateId) => string;
  updateResume: (id: string, updates: Partial<ResumeProfile>) => void;
  deleteResume: (id: string) => void;
  duplicateResume: (id: string) => string;
  setActiveResume: (id: string) => void;
  setDefaultResume: (id: string) => void;
  syncPortfolioToResume: (id: string) => void;
  saveResumeVersion: (id: string, versionName?: string) => void;
  restoreResumeVersion: (versionId: string) => void;
  deleteResumeVersion: (versionId: string) => void;

  // Reset Engine
  resetToDefaults: () => void;
}

export const useDeveloperStore = create<DeveloperStore>()(
  persist(
    (set, get) => ({
      // Default Preferences
      theme: 'dark',
      accentColor: 'indigo',
      setTheme: (theme) => set({ theme }),
      setAccentColor: (accentColor) => set({ accentColor }),

      // Resumes state
      resumes: INITIAL_RESUMES,
      activeResumeId: INITIAL_RESUMES[0].id,
      resumeVersions: [
        {
          id: 'ver_1',
          resumeId: INITIAL_RESUMES[0].id,
          versionName: 'v1.0 - Initial Software Engineer Profile',
          timestamp: new Date().toISOString(),
          snapshot: INITIAL_RESUMES[0]
        }
      ],

      createResume: (title, targetRole = 'Software Engineer', templateId = 'professional') => {
        const newId = `res_${Date.now()}`;
        const newResume: ResumeProfile = {
          id: newId,
          title,
          targetRole,
          templateId,
          isDefault: false,
          createdAt: new Date().toISOString().split('T')[0],
          updatedAt: new Date().toISOString().split('T')[0],
          personalInfo: {
            fullName: get().user.name,
            headline: targetRole,
            email: get().user.email,
            phone: '+91 98765 43210',
            location: get().user.location,
            website: 'https://srikrishna-dev.vercel.app',
            github: get().user.githubUrl,
            linkedin: get().user.linkedinUrl,
            twitter: get().user.twitterUrl,
            summary: get().user.bio
          },
          summary: get().user.bio,
          education: get().education,
          experience: get().experience,
          projects: get().projects,
          skills: get().skills,
          certificates: get().certificates,
          achievements: [],
          codingProfiles: [],
          socialLinks: get().socialLinks,
          languages: [{ id: `lang_${Date.now()}`, language: 'English', proficiency: 'Native' }],
          references: [],
          futureGoals: [],
          sectionOrder: [
            'personalInfo',
            'summary',
            'experience',
            'projects',
            'education',
            'skills',
            'certificates',
            'achievements',
            'codingProfiles',
            'languages',
            'socialLinks',
            'futureGoals',
            'references'
          ]
        };
        set((state) => ({
          resumes: [newResume, ...state.resumes],
          activeResumeId: newId
        }));
        return newId;
      },

      updateResume: (id, updates) => set((state) => ({
        resumes: state.resumes.map(r => r.id === id ? { ...r, ...updates, updatedAt: new Date().toISOString().split('T')[0] } : r)
      })),

      deleteResume: (id) => set((state) => {
        const remaining = state.resumes.filter(r => r.id !== id);
        const nextActive = state.activeResumeId === id ? (remaining[0]?.id || '') : state.activeResumeId;
        return {
          resumes: remaining,
          activeResumeId: nextActive
        };
      }),

      duplicateResume: (id) => {
        const target = get().resumes.find(r => r.id === id);
        if (!target) return id;
        const newId = `res_${Date.now()}`;
        const dup: ResumeProfile = {
          ...JSON.parse(JSON.stringify(target)),
          id: newId,
          title: `${target.title} (Copy)`,
          isDefault: false,
          createdAt: new Date().toISOString().split('T')[0],
          updatedAt: new Date().toISOString().split('T')[0]
        };
        set((state) => ({
          resumes: [dup, ...state.resumes],
          activeResumeId: newId
        }));
        return newId;
      },

      setActiveResume: (id) => set({ activeResumeId: id }),

      setDefaultResume: (id) => set((state) => ({
        resumes: state.resumes.map(r => ({ ...r, isDefault: r.id === id }))
      })),

      syncPortfolioToResume: (id) => set((state) => ({
        resumes: state.resumes.map(r => {
          if (r.id === id) {
            return {
              ...r,
              projects: state.projects,
              skills: state.skills,
              certificates: state.certificates,
              education: state.education,
              experience: state.experience,
              socialLinks: state.socialLinks,
              updatedAt: new Date().toISOString().split('T')[0]
            };
          }
          return r;
        })
      })),

      saveResumeVersion: (id, versionName) => set((state) => {
        const target = state.resumes.find(r => r.id === id);
        if (!target) return state;
        const vName = versionName || `Version ${new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}`;
        const newVersion: ResumeVersion = {
          id: `ver_${Date.now()}`,
          resumeId: id,
          versionName: vName,
          timestamp: new Date().toISOString(),
          snapshot: JSON.parse(JSON.stringify(target))
        };
        return {
          resumeVersions: [newVersion, ...state.resumeVersions]
        };
      }),

      restoreResumeVersion: (versionId) => set((state) => {
        const ver = state.resumeVersions.find(v => v.id === versionId);
        if (!ver) return state;
        const restoredSnapshot = JSON.parse(JSON.stringify(ver.snapshot));
        return {
          resumes: state.resumes.map(r => r.id === ver.resumeId ? restoredSnapshot : r),
          activeResumeId: ver.resumeId
        };
      }),

      deleteResumeVersion: (versionId) => set((state) => ({
        resumeVersions: state.resumeVersions.filter(v => v.id !== versionId)
      })),

      // Default Auth State
      isAuthenticated: true,
      user: INITIAL_USER,
      loginAsDemo: () => set({ isAuthenticated: true, user: INITIAL_USER }),
      loginWithGoogle: async () => {
        await signInWithGoogle();
        set({ isAuthenticated: true, user: INITIAL_USER });
      },
      loginWithEmail: (email, name) => set((state) => ({
        isAuthenticated: true,
        user: {
          ...state.user,
          email,
          name: name || email.split('@')[0],
          username: email.split('@')[0]
        }
      })),
      logout: () => {
        signOutSupabase();
        set({ isAuthenticated: false });
      },
      updateUserProfile: (updates) => set((state) => ({
        user: { ...state.user, ...updates }
      })),

      // Widget Layout Config
      widgets: [
        { id: 'w_welcome', name: 'Welcome & Score', visible: true },
        { id: 'w_goals', name: 'Daily Goals & Streak', visible: true },
        { id: 'w_connectors', name: 'Platform Activity', visible: true },
        { id: 'w_events', name: 'Upcoming Contests', visible: true },
        { id: 'w_github', name: 'GitHub Activity', visible: true },
        { id: 'w_projects', name: 'Recent Projects', visible: true },
        { id: 'w_ai', name: 'AI Insights', visible: true },
        { id: 'w_learning', name: 'Learning Progress', visible: true }
      ],
      toggleWidget: (id) => set((state) => ({
        widgets: state.widgets.map(w => w.id === id ? { ...w, visible: !w.visible } : w)
      })),

      // Connectors
      connectors: INITIAL_CONNECTORS,
      toggleConnectorStatus: (id, username) => set((state) => ({
        connectors: state.connectors.map(c => {
          if (c.id === id) {
            const nextConnected = !c.connected;
            return {
              ...c,
              connected: nextConnected,
              health: nextConnected ? 'Healthy' : 'Disconnected',
              username: username || c.username || 'dev_user',
              lastSync: nextConnected ? 'Just now' : 'Never'
            };
          }
          return c;
        })
      })),
      syncConnector: (id) => set((state) => ({
        connectors: state.connectors.map(c => c.id === id ? { ...c, lastSync: 'Just now', health: 'Healthy' } : c)
      })),

      // Contests
      contests: INITIAL_CONTESTS,
      toggleContestRegistration: (id) => set((state) => ({
        contests: state.contests.map(c => c.id === id ? { ...c, isRegistered: !c.isRegistered } : c)
      })),
      toggleContestReminder: (id) => set((state) => ({
        contests: state.contests.map(c => c.id === id ? { ...c, reminderEnabled: !c.reminderEnabled } : c)
      })),
      addContest: (contest) => set((state) => ({
        contests: [contest, ...state.contests]
      })),

      // Projects
      projects: INITIAL_PROJECTS,
      addProject: (project) => set((state) => ({
        projects: [project, ...state.projects]
      })),
      updateProject: (id, updates) => set((state) => ({
        projects: state.projects.map(p => p.id === id ? { ...p, ...updates } : p)
      })),
      deleteProject: (id) => set((state) => ({
        projects: state.projects.filter(p => p.id !== id)
      })),

      // Skills CMS
      skills: INITIAL_SKILLS,
      addSkill: (skill) => set((state) => ({ skills: [skill, ...state.skills] })),
      deleteSkill: (id) => set((state) => ({ skills: state.skills.filter(s => s.id !== id) })),

      // Certificates CMS
      certificates: INITIAL_CERTIFICATES,
      addCertificate: (cert) => set((state) => ({ certificates: [cert, ...state.certificates] })),
      deleteCertificate: (id) => set((state) => ({ certificates: state.certificates.filter(c => c.id !== id) })),

      // Blogs CMS
      blogs: INITIAL_BLOGS,
      addBlog: (blog) => set((state) => ({ blogs: [blog, ...state.blogs] })),
      deleteBlog: (id) => set((state) => ({ blogs: state.blogs.filter(b => b.id !== id) })),

      // Experience & Education CMS
      experience: INITIAL_EXPERIENCE,
      addExperience: (exp) => set((state) => ({ experience: [exp, ...state.experience] })),
      deleteExperience: (id) => set((state) => ({ experience: state.experience.filter(e => e.id !== id) })),

      education: INITIAL_EDUCATION,
      addEducation: (edu) => set((state) => ({ education: [edu, ...state.education] })),
      deleteEducation: (id) => set((state) => ({ education: state.education.filter(e => e.id !== id) })),

      // Social Links CMS
      socialLinks: INITIAL_SOCIAL_LINKS,
      addSocialLink: (link) => set((state) => ({ socialLinks: [link, ...state.socialLinks] })),
      deleteSocialLink: (id) => set((state) => ({ socialLinks: state.socialLinks.filter(s => s.id !== id) })),

      // Stats
      codingStats: INITIAL_CODING_STATS,
      githubAnalytics: INITIAL_GITHUB_ANALYTICS,

      // AI & Learning
      aiRecommendations: INITIAL_AI_RECOMMENDATIONS,
      skillGaps: INITIAL_SKILL_GAPS,
      learningItems: INITIAL_LEARNING_ITEMS,
      updateLearningProgress: (id, progress) => set((state) => ({
        learningItems: state.learningItems.map(l => l.id === id ? {
          ...l,
          progress,
          completedModules: Math.round((progress / 100) * l.totalModules),
          status: progress >= 100 ? 'Completed' : 'In Progress'
        } : l)
      })),

      // Achievements & Timeline
      achievements: INITIAL_ACHIEVEMENTS,
      timeline: INITIAL_TIMELINE,
      addTimelineEvent: (event) => set((state) => ({
        timeline: [event, ...state.timeline]
      })),

      // Graph Nodes
      knowledgeNodes: INITIAL_KNOWLEDGE_NODES,

      // System Notifications
      notifications: INITIAL_NOTIFICATIONS,
      markNotificationRead: (id) => set((state) => ({
        notifications: state.notifications.map(n => n.id === id ? { ...n, read: true } : n)
      })),
      clearAllNotifications: () => set({ notifications: [] }),

      // Reset Engine implementation
      resetToDefaults: () => set({
        theme: 'dark',
        accentColor: 'indigo',
        isAuthenticated: true,
        user: INITIAL_USER,
        connectors: INITIAL_CONNECTORS,
        contests: INITIAL_CONTESTS,
        projects: INITIAL_PROJECTS,
        skills: INITIAL_SKILLS,
        certificates: INITIAL_CERTIFICATES,
        blogs: INITIAL_BLOGS,
        experience: INITIAL_EXPERIENCE,
        education: INITIAL_EDUCATION,
        socialLinks: INITIAL_SOCIAL_LINKS,
        codingStats: INITIAL_CODING_STATS,
        githubAnalytics: INITIAL_GITHUB_ANALYTICS,
        aiRecommendations: INITIAL_AI_RECOMMENDATIONS,
        skillGaps: INITIAL_SKILL_GAPS,
        learningItems: INITIAL_LEARNING_ITEMS,
        achievements: INITIAL_ACHIEVEMENTS,
        timeline: INITIAL_TIMELINE,
        knowledgeNodes: INITIAL_KNOWLEDGE_NODES,
        notifications: INITIAL_NOTIFICATIONS,
        resumes: INITIAL_RESUMES,
        activeResumeId: INITIAL_RESUMES[0].id,
        resumeVersions: []
      })
    }),
    {
      name: 'dev-os-store-v1',
      partialize: (state) => ({
        theme: state.theme,
        accentColor: state.accentColor,
        isAuthenticated: state.isAuthenticated,
        user: state.user,
        widgets: state.widgets,
        connectors: state.connectors,
        contests: state.contests,
        projects: state.projects,
        skills: state.skills,
        certificates: state.certificates,
        blogs: state.blogs,
        experience: state.experience,
        education: state.education,
        socialLinks: state.socialLinks,
        learningItems: state.learningItems,
        timeline: state.timeline,
        resumes: state.resumes,
        activeResumeId: state.activeResumeId,
        resumeVersions: state.resumeVersions
      }),
      merge: (persistedState: any, currentState) => {
        if (!persistedState || typeof persistedState !== 'object') return currentState;
        return {
          ...currentState,
          ...persistedState,
          projects:
            persistedState.projects &&
            Array.isArray(persistedState.projects) &&
            persistedState.projects.length > 0
              ? persistedState.projects
              : currentState.projects,
          skills:
            persistedState.skills &&
            Array.isArray(persistedState.skills) &&
            persistedState.skills.length > 0
              ? persistedState.skills
              : currentState.skills,
          resumes:
            persistedState.resumes &&
            Array.isArray(persistedState.resumes) &&
            persistedState.resumes.length > 0
              ? persistedState.resumes
              : currentState.resumes,
          experience:
            persistedState.experience &&
            Array.isArray(persistedState.experience) &&
            persistedState.experience.length > 0
              ? persistedState.experience
              : currentState.experience,
          education:
            persistedState.education &&
            Array.isArray(persistedState.education) &&
            persistedState.education.length > 0
              ? persistedState.education
              : currentState.education,
          socialLinks:
            persistedState.socialLinks &&
            Array.isArray(persistedState.socialLinks) &&
            persistedState.socialLinks.length > 0
              ? persistedState.socialLinks
              : currentState.socialLinks,
        };
      }
    }
  )
);

