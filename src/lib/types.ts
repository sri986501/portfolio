export type ThemeMode = 'dark' | 'midnight' | 'cyberpunk' | 'synthwave' | 'light';
export type AccentColor = 'indigo' | 'emerald' | 'violet' | 'cyan' | 'amber' | 'rose';

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  email: string;
  avatar: string;
  title: string;
  location: string;
  bio: string;
  developerScore: number;
  joinedDate: string;
  streakDays: number;
  problemsSolved: number;
  contestsCount: number;
  openSourcePRs: number;
  currentStatus: 'Open to Work' | 'Building Startup' | 'Available for Freelance' | 'Learning AI';
  nowBuilding: string;
  githubUrl: string;
  linkedinUrl: string;
  twitterUrl: string;
  portfolioVersion: string;
}

export type PlatformId = 
  | 'github' 
  | 'leetcode' 
  | 'codechef' 
  | 'codeforces' 
  | 'geeksforgeeks' 
  | 'hackerrank' 
  | 'codingninjas' 
  | 'kaggle' 
  | 'devto' 
  | 'medium' 
  | 'hashnode' 
  | 'linkedin' 
  | 'behance' 
  | 'dribbble' 
  | 'stackoverflow';

export interface ConnectorPlatform {
  id: PlatformId;
  name: string;
  logoIcon: string;
  connected: boolean;
  username: string;
  lastSync: string;
  health: 'Healthy' | 'Syncing' | 'Action Needed' | 'Disconnected';
  profileUrl: string;
  stats: {
    label: string;
    value: string | number;
    sublabel?: string;
  }[];
}

export interface ContestEvent {
  id: string;
  platform: string;
  platformId: PlatformId;
  title: string;
  startTime: string; // ISO string
  durationMinutes: number;
  url: string;
  difficulty: 'Easy' | 'Medium' | 'Hard' | 'All Levels';
  priority: 'High' | 'Medium' | 'Low';
  aiRecommendedReason?: string;
  isRegistered: boolean;
  reminderEnabled: boolean;
}

export interface ProjectItem {
  id: string;
  title: string;
  slug: string;
  tagline: string;
  description: string;
  category: 
    | 'Full-Stack SaaS' 
    | 'AI / Machine Learning' 
    | 'Developer Tool' 
    | 'Mobile App' 
    | 'Open Source'
    | 'AI + Full Stack'
    | 'AI / NLP'
    | 'AI / Deep Learning'
    | 'Full Stack / Product'
    | 'Full Stack / Collaboration'
    | 'AI / Systems'
    | (string & {});
  status: 'Planning' | 'Development' | 'Testing' | 'Completed' | 'Archived';
  progress: number; // 0 - 100
  heroImage: string;
  demoUrl: string;
  githubUrl: string;
  techStack: string[];
  features: string[];
  timeline: string;
  version: string;
  views: number;
  likes: number;
  stars: number;
  downloads: number;
  aiSummary: string;
  futureScope: string[];
  challenges: string[];
  screenshots: string[];
  changelog: { version: string; date: string; changes: string[] }[];
  hidden?: boolean;
}

export interface SkillItem {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'Database' | 'AI / ML' | 'DevOps' | 'Tools' | 'Creative' | (string & {});
  proficiency: number; // 0-100
  icon?: string;
  hidden?: boolean;
}

export interface CertificateItem {
  id: string;
  title: string;
  issuer: string;
  issueDate: string;
  expiryDate?: string;
  credentialUrl: string;
  badgeImage?: string;
  hidden?: boolean;
}

export interface BlogItem {
  id: string;
  title: string;
  slug: string;
  summary: string;
  publishedDate: string;
  readTime: string;
  platform: 'Dev.to' | 'Medium' | 'Hashnode' | 'Personal';
  url: string;
  tags: string[];
  views: number;
  hidden?: boolean;
}

export interface ExperienceItem {
  id: string;
  company: string;
  role: string;
  startDate: string;
  endDate: string; // 'Present' or date
  location: string;
  description: string;
  highlights: string[];
  skills: string[];
  hidden?: boolean;
}

export interface EducationItem {
  id: string;
  institution: string;
  degree: string;
  fieldOfStudy: string;
  startDate: string;
  endDate: string;
  grade?: string;
  hidden?: boolean;
}

export interface AchievementItem {
  id: string;
  title: string;
  category: 'Hackathon' | 'Coding' | 'Open Source' | 'Career';
  date: string;
  description: string;
  badge: string;
  hidden?: boolean;
}

export interface SocialLinkItem {
  id: string;
  platform: string;
  url: string;
  icon: string;
  hidden?: boolean;
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  deliverables: string[];
  hidden?: boolean;
}

export interface TestimonialItem {
  id: string;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  hidden?: boolean;
}

export interface CodingStats {
  platform: string;
  username: string;
  rating: number;
  maxRating: number;
  rank: string;
  globalRank: number;
  problemsSolved: {
    total: number;
    easy: number;
    medium: number;
    hard: number;
  };
  ratingHistory: { date: string; rating: number; contest: string }[];
  submissionsHeatmap: { date: string; count: number }[];
}

export interface GithubAnalytics {
  username: string;
  totalCommitsThisYear: number;
  currentStreak: number;
  longestStreak: number;
  totalStars: number;
  totalForks: number;
  totalRepos: number;
  followers: number;
  following: number;
  topLanguages: { name: string; percentage: number; color: string }[];
  recentCommits: {
    id: string;
    repo: string;
    message: string;
    timeAgo: string;
    url: string;
  }[];
  openPullRequests: number;
  openIssues: number;
}

export interface AICareerRecommendation {
  id: string;
  category: 'Skills to Learn' | 'Target Certification' | 'Hackathon to Join' | 'Recommended Project' | 'Career Strategy';
  title: string;
  description: string;
  impactScore: number;
  matchPercentage: number;
  actionUrl?: string;
  tags: string[];
}

export interface SkillGapItem {
  skill: string;
  category: string;
  currentLevel: number;
  targetLevel: number;
  recommendation: string;
}

export interface LearningItem {
  id: string;
  title: string;
  type: 'Course' | 'Book' | 'Documentation' | 'Certification' | 'Research Paper';
  provider: string;
  progress: number;
  totalModules: number;
  completedModules: number;
  estimatedCompletion: string;
  status: 'In Progress' | 'Completed' | 'Up Next';
  url: string;
}

export interface AchievementBadge {
  id: string;
  title: string;
  category: 'Coding' | 'GitHub' | 'Hackathon' | 'Community' | 'Career';
  tier: 'Bronze' | 'Silver' | 'Gold' | 'Diamond';
  icon: string;
  description: string;
  unlocked: boolean;
  unlockedDate?: string;
  progress: number;
  requirementText: string;
}

export interface TimelineEvent {
  id: string;
  year: string;
  date: string;
  title: string;
  category: 'Career' | 'Education' | 'Hackathon' | 'Open Source' | 'Project' | 'Contest';
  description: string;
  icon: string;
  location?: string;
  badge?: string;
  link?: string;
  hidden?: boolean;
}

export interface KnowledgeNode {
  id: string;
  label: string;
  category: 'Skill' | 'Project' | 'Certification' | 'Platform' | 'Framework';
  level: number;
  connections: string[];
}

export interface SystemNotification {
  id: string;
  title: string;
  message: string;
  timeAgo: string;
  read: boolean;
  type: 'contest' | 'hackathon' | 'github' | 'learning' | 'system';
  actionUrl?: string;
}

export type ResumeTemplateId = 'professional' | 'ats' | 'modern' | 'minimal' | 'corporate';

export interface ResumeLanguageItem {
  id: string;
  language: string;
  proficiency: 'Native' | 'Fluent' | 'Proficient' | 'Intermediate' | 'Basic';
  hidden?: boolean;
}

export interface ResumeReferenceItem {
  id: string;
  name: string;
  role: string;
  company: string;
  email?: string;
  phone?: string;
  hidden?: boolean;
}

export interface ResumeFutureGoalItem {
  id: string;
  title: string;
  targetDate: string;
  status: 'In Progress' | 'Planned' | 'Achieved';
  hidden?: boolean;
}

export interface ResumeCodingProfileItem {
  id: string;
  platform: string;
  username: string;
  rating?: number;
  rank?: string;
  url: string;
  hidden?: boolean;
}

export interface ResumeProfile {
  id: string;
  title: string;
  targetRole: string;
  templateId: ResumeTemplateId;
  isDefault: boolean;
  createdAt: string;
  updatedAt: string;
  personalInfo: {
    fullName: string;
    headline: string;
    email: string;
    phone: string;
    location: string;
    website: string;
    github: string;
    linkedin: string;
    twitter: string;
    summary: string;
  };
  summary: string;
  education: EducationItem[];
  experience: ExperienceItem[];
  projects: ProjectItem[];
  skills: SkillItem[];
  certificates: CertificateItem[];
  achievements: AchievementItem[];
  codingProfiles: ResumeCodingProfileItem[];
  socialLinks: SocialLinkItem[];
  languages: ResumeLanguageItem[];
  references: ResumeReferenceItem[];
  futureGoals: ResumeFutureGoalItem[];
  sectionOrder: string[];
  customStyles?: {
    primaryColor?: string;
    fontFamily?: string;
    fontSize?: string;
  };
}

export interface ResumeVersion {
  id: string;
  resumeId: string;
  versionName: string;
  timestamp: string;
  snapshot: ResumeProfile;
}

