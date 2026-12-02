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
  SkillItem,
  CertificateItem,
  BlogItem,
  ExperienceItem,
  EducationItem,
  AchievementItem,
  SocialLinkItem,
  ServiceItem,
  TestimonialItem,
  ResumeProfile
} from '../types';

export const INITIAL_USER: UserProfile = {
  id: 'dev_user_01',
  name: 'Sriprabanchan V',
  username: 'sri986501',
  email: 'kit28.24bad163@gmail.com',
  avatar: '/assets/images/profile.png',
  title: 'Full Stack AI Engineer / Creative Technologist',
  location: 'Coimbatore, India – 641402',
  bio: 'B.Tech Artificial Intelligence and Data Science student at Kalaignar Karunanidhi Institute of Technology, Coimbatore. I work across Python full-stack development, AI integration, databases, competitive programming and visual design. My goal is to become a Full Stack AI Engineer who can take an idea from architecture to an intelligent, usable product.',
  developerScore: 920,
  joinedDate: 'August 2024',
  streakDays: 65,
  problemsSolved: 1000,
  contestsCount: 80,
  openSourcePRs: 18,
  currentStatus: 'Open to Work',
  nowBuilding: 'SkillVerse AI — AI-Powered Learning Operating System',
  githubUrl: 'https://github.com/sri986501',
  linkedinUrl: 'https://linkedin.com/in/sriprabanchan-vetriyazhagan',
  twitterUrl: 'https://github.com/sri986501',
  portfolioVersion: 'v4.5.0-CreativeTech'
};

export const INITIAL_CONNECTORS: ConnectorPlatform[] = [
  {
    id: 'github',
    name: 'GitHub',
    logoIcon: 'Github',
    connected: true,
    username: 'sri986501',
    lastSync: '5 mins ago',
    health: 'Healthy',
    profileUrl: 'https://github.com/sri986501',
    stats: [
      { label: 'Repos', value: 15 },
      { label: 'Stars', value: 120 },
      { label: 'Commits (2026)', value: 850 },
      { label: 'Collaborative Dev', value: 'Active' }
    ]
  },
  {
    id: 'leetcode',
    name: 'LeetCode',
    logoIcon: 'Code2',
    connected: true,
    username: '711524bad163',
    lastSync: '12 mins ago',
    health: 'Healthy',
    profileUrl: 'https://leetcode.com/711524bad163',
    stats: [
      { label: 'Solved', value: '500+' },
      { label: 'Rating', value: '1400+' },
      { label: 'Standing', value: 'Top 15 Rank in College' },
      { label: 'Contests', value: '50+' }
    ]
  },
  {
    id: 'codechef',
    name: 'CodeChef',
    logoIcon: 'Award',
    connected: true,
    username: 'sriveridevi',
    lastSync: '1 hour ago',
    health: 'Healthy',
    profileUrl: 'https://codechef.com/users/sriveridevi',
    stats: [
      { label: 'Rating', value: '1400+' },
      { label: 'Stars', value: '3★' },
      { label: 'Contests', value: '50+' }
    ]
  },
  {
    id: 'codeforces',
    name: 'Codeforces',
    logoIcon: 'Terminal',
    connected: true,
    username: 'sri986501',
    lastSync: '2 hours ago',
    health: 'Healthy',
    profileUrl: 'https://codeforces.com',
    stats: [
      { label: 'Status', value: 'Active Coder' },
      { label: 'Focus', value: 'Algorithms' }
    ]
  },
  {
    id: 'linkedin',
    name: 'LinkedIn',
    logoIcon: 'Share2',
    connected: true,
    username: 'sriprabanchan-vetriyazhagan',
    lastSync: '20 mins ago',
    health: 'Healthy',
    profileUrl: 'https://linkedin.com/in/sriprabanchan-vetriyazhagan',
    stats: [
      { label: 'Connections', value: '500+' },
      { label: 'Status', value: 'Open to Work' }
    ]
  }
];

export const INITIAL_CONTESTS: ContestEvent[] = [
  {
    id: 'c_lc_w412',
    platform: 'LeetCode',
    platformId: 'leetcode',
    title: 'LeetCode Weekly Contest',
    startTime: new Date(Date.now() + 86400000 * 2).toISOString(),
    durationMinutes: 90,
    url: 'https://leetcode.com/contest',
    difficulty: 'Medium',
    priority: 'High',
    aiRecommendedReason: 'Target rating push above 1500+',
    isRegistered: true,
    reminderEnabled: true
  },
  {
    id: 'c_cc_start150',
    platform: 'CodeChef',
    platformId: 'codechef',
    title: 'CodeChef Starters Contest',
    startTime: new Date(Date.now() + 86400000 * 4).toISOString(),
    durationMinutes: 120,
    url: 'https://codechef.com/contests',
    difficulty: 'Medium',
    priority: 'Medium',
    aiRecommendedReason: 'Maintain 1400+ rating on CodeChef (3★)',
    isRegistered: true,
    reminderEnabled: true
  }
];

export const INITIAL_PROJECTS: ProjectItem[] = [
  {
    id: 'p_skillverse',
    title: 'SkillVerse AI — AI-Powered Learning Operating System',
    slug: 'skillverse-ai',
    tagline: 'A personalized and gamified learning platform built for coding and technical skill development.',
    description: 'A personalized and gamified learning platform built for coding and technical skill development. Designed and built with Next.js, TypeScript, and Prisma, featuring personalized learning, gamified learning, coding education, technical skill development, and an AI-powered learning experience with database-backed progress tracking.',
    category: 'AI + Full Stack',
    status: 'Completed',
    progress: 100,
    heroImage: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1000',
    demoUrl: 'https://github.com/sri986501',
    githubUrl: 'https://github.com/sri986501',
    techStack: ['Next.js', 'TypeScript', 'Prisma', 'AI Integration'],
    features: [
      'Personalized learning pathways',
      'Gamified learning logic & streak rewards',
      'Coding education interactive practice',
      'Technical skill development progress tracking',
      'AI-powered learning experience'
    ],
    timeline: 'Featured Project',
    version: 'v1.0.0',
    views: 1420,
    likes: 210,
    stars: 95,
    downloads: 50,
    aiSummary: 'AI-powered Learning Operating System with personalized, gamified and interactive learning focused on coding and technical skills.',
    futureScope: ['Real-time AI voice mentoring', 'Collaborative peer code reviews'],
    challenges: ['Optimizing adaptive curriculum delivery', 'Gamification progression schema'],
    screenshots: [],
    changelog: [
      { version: 'v1.0.0', date: '2026-06-01', changes: ['Production release with Next.js, Prisma, and adaptive learning paths'] }
    ]
  },
  {
    id: 'p_resume_screening',
    title: 'AI-Powered Resume Screening & Job Recommendation System',
    slug: 'resume-screening-ai',
    tagline: 'NLP-based system using TF-IDF and cosine similarity to automate resume screening and generate ranked job recommendations.',
    description: 'NLP-based system using TF-IDF and cosine similarity to automate resume screening and generate ranked job recommendations.',
    category: 'AI / NLP',
    status: 'Completed',
    progress: 100,
    heroImage: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?auto=format&fit=crop&q=80&w=1000',
    demoUrl: 'https://github.com/sri986501',
    githubUrl: 'https://github.com/sri986501',
    techStack: ['Python', 'NLP', 'TF-IDF', 'Cosine Similarity', 'Machine Learning'],
    features: [
      'Automated resume text parsing',
      'TF-IDF feature vectorization',
      'Cosine similarity ranking algorithm',
      'Ranked job recommendation engine'
    ],
    timeline: '1 Month',
    version: 'v1.0.0',
    views: 950,
    likes: 140,
    stars: 62,
    downloads: 25,
    aiSummary: 'NLP-based system using TF-IDF and cosine similarity to automate resume screening and generate ranked job recommendations.',
    futureScope: ['Semantic embedding fine-tuning'],
    challenges: ['Handling varied resume layout formats'],
    screenshots: [],
    changelog: []
  },
  {
    id: 'p_lecture_notes',
    title: 'Automatic Lecture Notes Generation from Video',
    slug: 'lecture-notes-generation',
    tagline: 'AI framework combining speech recognition, semantic analysis and a hybrid LSTM + CNN approach to generate concise lecture notes.',
    description: 'AI framework combining speech recognition, semantic analysis and a hybrid LSTM + CNN approach to generate concise lecture notes.',
    category: 'AI / Deep Learning',
    status: 'Completed',
    progress: 100,
    heroImage: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1000',
    demoUrl: 'https://github.com/sri986501',
    githubUrl: 'https://github.com/sri986501',
    techStack: ['Speech Recognition', 'Semantic Analysis', 'LSTM', 'CNN', 'Deep Learning'],
    features: [
      'Video audio demuxing & extraction',
      'Speech recognition acoustic transcribing',
      'Semantic analysis summarization',
      'Hybrid LSTM+CNN neural architecture'
    ],
    timeline: '2 Months',
    version: 'v1.0.0',
    views: 1100,
    likes: 165,
    stars: 78,
    downloads: 32,
    aiSummary: 'AI framework combining speech recognition, semantic analysis and a hybrid LSTM + CNN approach to generate concise lecture notes.',
    futureScope: ['Multi-lingual translation support'],
    challenges: ['Noise filtration in lecture recordings'],
    screenshots: [],
    changelog: []
  },
  {
    id: 'p_farm_fresh',
    title: 'Farm Fresh',
    slug: 'farm-fresh-platform',
    tagline: 'Farmer-to-customer direct sales platform designed to reduce middlemen and connect local farmers directly with customers.',
    description: 'Farmer-to-customer direct sales platform designed to reduce middlemen and connect local farmers directly with customers.',
    category: 'Full Stack / Product',
    status: 'Completed',
    progress: 100,
    heroImage: 'https://images.unsplash.com/photo-1500937386664-56d1dfef3854?auto=format&fit=crop&q=80&w=1000',
    demoUrl: 'https://github.com/sri986501',
    githubUrl: 'https://github.com/sri986501',
    techStack: ['Full Stack', 'Database', 'Product Design'],
    features: [
      'Direct grower produce listings',
      'Consumer ordering & discovery',
      'Nearby location-based discovery',
      'Order tracking & transparent pricing'
    ],
    timeline: '1 Month',
    version: 'v1.0.0',
    views: 820,
    likes: 110,
    stars: 45,
    downloads: 18,
    aiSummary: 'Farmer-to-customer direct sales platform designed to reduce middlemen and connect local farmers directly with customers.',
    futureScope: ['Dedicated mobile interface'],
    challenges: ['Schema modeling for regional produce logistics'],
    screenshots: [],
    changelog: []
  },
  {
    id: 'p_collab_space',
    title: 'Collab Space',
    slug: 'collab-space',
    tagline: 'Collaborative software project focused on building useful real-world collaboration workflows.',
    description: 'Collaborative software project focused on building useful real-world collaboration workflows.',
    category: 'Full Stack / Collaboration',
    status: 'Completed',
    progress: 100,
    heroImage: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&q=80&w=1000',
    demoUrl: 'https://github.com/sri986501',
    githubUrl: 'https://github.com/sri986501',
    techStack: ['Full Stack', 'Collaboration', 'Product Development'],
    features: [
      'Real-time developer team coordination',
      'Workspace project tracking',
      'Shared module documentation',
      'Collaborative task boards'
    ],
    timeline: '1 Month',
    version: 'v1.0.0',
    views: 680,
    likes: 95,
    stars: 38,
    downloads: 15,
    aiSummary: 'Collaborative software project focused on building useful real-world collaboration workflows.',
    futureScope: ['Integrated audio huddle rooms'],
    challenges: ['State synchronization across active collaborators'],
    screenshots: [],
    changelog: []
  },
  {
    id: 'p_real_world_systems',
    title: 'AI + Real World Systems',
    slug: 'ai-real-world-systems',
    tagline: 'Exploration of AI-assisted products, Generative AI, LLM applications, IoT-integrated systems and scalable backend architecture.',
    description: 'Exploration of AI-assisted products, Generative AI, LLM applications, IoT-integrated systems and scalable backend architecture.',
    category: 'AI / Systems',
    status: 'Completed',
    progress: 100,
    heroImage: 'https://images.unsplash.com/photo-1518770660439-4636190af475?auto=format&fit=crop&q=80&w=1000',
    demoUrl: 'https://github.com/sri986501',
    githubUrl: 'https://github.com/sri986501',
    techStack: ['AI', 'GenAI', 'LLMs', 'IoT', 'Backend Systems'],
    features: [
      'AI-assisted product workflows',
      'Generative AI & LLM application patterns',
      'IoT edge telemetry & hardware interface',
      'Scalable backend system architecture'
    ],
    timeline: 'Active Research',
    version: 'v1.0.0',
    views: 890,
    likes: 130,
    stars: 52,
    downloads: 20,
    aiSummary: 'Exploration of AI-assisted products, Generative AI, LLM applications, IoT-integrated systems and scalable backend architecture.',
    futureScope: ['Autonomous agentic workflows', 'Edge TPU optimization'],
    challenges: ['Real-time sensor fusion with LLM reasoning'],
    screenshots: [],
    changelog: [
      { version: 'v1.0.0', date: '2025-10', changes: ['Initial release of AI and IoT architecture framework'] }
    ]
  },
  {
    id: 'p_skin_disease_cnn',
    title: 'AI-Driven Public Health Skin Disease Analyzer using CNN',
    slug: 'skin-disease-analyzer-cnn',
    tagline: 'Computer vision application using CNN for skin disease image classification.',
    description: 'Deep learning computer vision application for automated dermatological image classification using Convolutional Neural Networks (CNN) to assist early public health screening.',
    category: 'AI / Machine Learning',
    status: 'Completed',
    progress: 100,
    heroImage: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1000',
    demoUrl: 'https://github.com/sri986501',
    githubUrl: 'https://github.com/sri986501',
    techStack: ['Python', 'Deep Learning', 'CNN', 'Scikit-Learn', 'Image Processing'],
    features: [
      'Dermatological image classification',
      'CNN spatial feature extraction',
      'Confidence scoring report',
      'Public health screening support'
    ],
    timeline: '1 Month',
    version: 'v1.0.0',
    views: 890,
    likes: 120,
    stars: 55,
    downloads: 20,
    aiSummary: 'Deep learning CNN model evaluating skin disease images for automated triage support.',
    futureScope: ['Mobile edge inference'],
    challenges: ['Class imbalance in dermatological training datasets'],
    screenshots: [],
    changelog: []
  },
  {
    id: 'p_brain_tumour_mri',
    title: 'Brain Tumour Analyzer from MRI Scan Results using a Trained Model',
    slug: 'brain-tumour-analyzer-mri',
    tagline: 'Trained deep learning model for brain tumour analysis from MRI neuroimaging scans.',
    description: 'Deep learning diagnostic support framework evaluating MRI neuroimaging scans using a trained neural network model to highlight tumour regions and assist preliminary analysis.',
    category: 'AI / Machine Learning',
    status: 'Completed',
    progress: 100,
    heroImage: 'https://images.unsplash.com/photo-1559757175-5700dde675bc?auto=format&fit=crop&q=80&w=1000',
    demoUrl: 'https://github.com/sri986501',
    githubUrl: 'https://github.com/sri986501',
    techStack: ['Python', 'Deep Learning', 'CNN', 'Medical Imaging', 'Scikit-Learn'],
    features: [
      'MRI scan image preprocessing',
      'Tumour region detection & classification',
      'Trained model inference pipeline',
      'Diagnostic assistance report'
    ],
    timeline: '1 Month',
    version: 'v1.0.0',
    views: 920,
    likes: 135,
    stars: 58,
    downloads: 22,
    aiSummary: 'Trained neural network model analyzing MRI scans for brain tumour detection and diagnostic assistance.',
    futureScope: ['3D volumetric MRI segmentation'],
    challenges: ['Contrast normalization in MRI slices'],
    screenshots: [],
    changelog: []
  }
];

export const INITIAL_CODING_STATS: CodingStats = {
  platform: 'LeetCode & CodeChef',
  username: '711524bad163 & sriveridevi',
  rating: 1400,
  maxRating: 1425,
  rank: '3★ Coder & Top 15 in College CP',
  globalRank: 15,
  problemsSolved: {
    total: 1000,
    easy: 450,
    medium: 420,
    hard: 130
  },
  ratingHistory: [
    { date: '2025', rating: 1250, contest: 'Global Contests' },
    { date: '2026', rating: 1400, contest: 'CodeChef & LeetCode' }
  ],
  submissionsHeatmap: Array.from({ length: 365 }, (_, i) => ({
    date: new Date(Date.now() - (364 - i) * 86400000).toISOString().split('T')[0],
    count: Math.floor(Math.random() * 5)
  }))
};

export const INITIAL_GITHUB_ANALYTICS: GithubAnalytics = {
  username: 'sri986501',
  totalCommitsThisYear: 850,
  currentStreak: 65,
  longestStreak: 80,
  totalStars: 120,
  totalForks: 35,
  totalRepos: 15,
  followers: 95,
  following: 40,
  topLanguages: [
    { name: 'Python', percentage: 45, color: '#3572A5' },
    { name: 'TypeScript', percentage: 25, color: '#3178c6' },
    { name: 'C++', percentage: 18, color: '#f34b7d' },
    { name: 'HTML/CSS', percentage: 12, color: '#e34c26' }
  ],
  recentCommits: [
    { id: 'c1', repo: 'SkillVerse-AI', message: 'feat: add progress tracking backend APIs', timeAgo: '3 hours ago', url: 'https://github.com/sri986501' },
    { id: 'c2', repo: 'Resume-Screening-AI', message: 'refactor: optimize TF-IDF vector matrix computation', timeAgo: 'Yesterday', url: 'https://github.com/sri986501' }
  ],
  openPullRequests: 3,
  openIssues: 1
};

export const INITIAL_AI_RECOMMENDATIONS: AICareerRecommendation[] = [
  {
    id: 'r1',
    category: 'Skills to Learn',
    title: 'Advanced Full Stack & System Development',
    description: 'Expand scalable backend architectures and LLM application integrations for end-to-end intelligent products.',
    impactScore: 95,
    matchPercentage: 96,
    tags: ['Full Stack', 'AI', 'System Development']
  },
  {
    id: 'r2',
    category: 'Career Strategy',
    title: 'Full Stack AI Engineer Track',
    description: 'Combine robust Python and Next.js full-stack systems with practical AI/ML model integration.',
    impactScore: 94,
    matchPercentage: 95,
    tags: ['AI Engineer', 'Python', 'Next.js']
  }
];

export const INITIAL_SKILL_GAPS: SkillGapItem[] = [
  { 
    skill: 'Scalable Backend Architecture & System Design', 
    category: 'System Development', 
    currentLevel: 82, 
    targetLevel: 95, 
    recommendation: 'Deepen production-level system design and scalable microservices patterns.' 
  },
  { 
    skill: 'Advanced AI/ML & Generative AI Applications', 
    category: 'Applied AI', 
    currentLevel: 85, 
    targetLevel: 95, 
    recommendation: 'Build LLM-based applications and production-level generative AI integrations.' 
  }
];

export const INITIAL_LEARNING_ITEMS: LearningItem[] = [
  {
    id: 'l1',
    title: 'Advanced Full Stack Development & System Design',
    type: 'Course',
    provider: 'Industry Practice',
    progress: 85,
    totalModules: 10,
    completedModules: 8,
    estimatedCompletion: 'Active Learning',
    status: 'In Progress',
    url: 'https://github.com/sri986501'
  },
  {
    id: 'l2',
    title: 'Generative AI & LLM-Based Applications',
    type: 'Course',
    provider: 'Applied AI Practice',
    progress: 80,
    totalModules: 10,
    completedModules: 8,
    estimatedCompletion: 'Active Learning',
    status: 'In Progress',
    url: 'https://github.com/sri986501'
  },
  {
    id: 'l3',
    title: 'Competitive Programming Mastery',
    type: 'Course',
    provider: 'LeetCode & CodeChef',
    progress: 90,
    totalModules: 12,
    completedModules: 10,
    estimatedCompletion: 'Active Daily Practice',
    status: 'In Progress',
    url: 'https://leetcode.com/711524bad163'
  }
];

export const INITIAL_ACHIEVEMENTS: AchievementBadge[] = [
  { 
    id: 'a1', 
    title: '500+ LeetCode Problems Solved', 
    category: 'Coding', 
    tier: 'Gold', 
    icon: 'Code2', 
    description: '500+ LeetCode problems solved with 1400+ rating on CodeChef (3★) and LeetCode.', 
    unlocked: true, 
    unlockedDate: '2026', 
    progress: 100, 
    requirementText: '500 LeetCode problems' 
  },
  { 
    id: 'a2', 
    title: 'Top 15 Competitive Programmer', 
    category: 'Coding', 
    tier: 'Diamond', 
    icon: 'Trophy', 
    description: 'Top 15 among 400+ students in a college-level competitive programming competition.', 
    unlocked: true, 
    unlockedDate: '2026', 
    progress: 100, 
    requirementText: 'Top 15 Rank' 
  },
  { 
    id: 'a3', 
    title: '500+ Problems Across Platforms', 
    category: 'Coding', 
    tier: 'Gold', 
    icon: 'Award', 
    description: '500+ problems solved across coding platforms.', 
    unlocked: true, 
    unlockedDate: '2026', 
    progress: 100, 
    requirementText: '500 platform problems' 
  },
  { 
    id: 'a4', 
    title: '50+ Global Contest Participant', 
    category: 'Coding', 
    tier: 'Silver', 
    icon: 'Terminal', 
    description: 'Participated in 50+ global competitive programming contests on LeetCode and CodeChef.', 
    unlocked: true, 
    unlockedDate: '2026', 
    progress: 100, 
    requirementText: '50 Global Contests' 
  },
  { 
    id: 'a5', 
    title: 'Multi-Hackathon Innovation Participant', 
    category: 'Hackathon', 
    tier: 'Gold', 
    icon: 'Trophy', 
    description: 'Participated in multiple AI, software and innovation-focused hackathons: Hacksphere 2.0, PLUTUS\'25 Mineral Forecasting, GHCI\'25 AI Hackathon, AMD Slingshot, BUILDATHON, and 5+ additional events, gaining experience in rapid product development, teamwork and problem-solving.', 
    unlocked: true, 
    unlockedDate: '2025–2026', 
    progress: 100, 
    requirementText: 'Rapid Product Building' 
  },
  { 
    id: 'a6', 
    title: 'Quantum & Cyber Security Workshop', 
    category: 'Career', 
    tier: 'Silver', 
    icon: 'Award', 
    description: 'ANRF Sponsored Workshop & Hands-on Session: "Quantum Meets Cyber: Reinventing Sustainable Security for the Digital Age".', 
    unlocked: true, 
    unlockedDate: '2025', 
    progress: 100, 
    requirementText: 'ANRF Sponsored Session' 
  }
];

export const INITIAL_TIMELINE: TimelineEvent[] = [
  { 
    id: 't1', 
    year: '2025', 
    date: 'June 2025 – September 2025', 
    title: 'Full Stack Python Developer Intern', 
    category: 'Career', 
    description: 'Worked with Python, Django, Flask, REST APIs, MySQL, Frontend development, Backend logic, Automation, Git, and Collaborative development.', 
    icon: 'Briefcase', 
    location: 'Coimbatore, India' 
  },
  { 
    id: 't2', 
    year: '2024', 
    date: '2024 – Expected 01/2028', 
    title: 'B.Tech – Artificial Intelligence and Data Science', 
    category: 'Education', 
    description: 'Kalaignar Karunanidhi Institute of Technology, Coimbatore. CGPA: 8.43.', 
    icon: 'GraduationCap', 
    location: 'Coimbatore, India' 
  }
];

export const INITIAL_KNOWLEDGE_NODES: KnowledgeNode[] = [
  { id: 'n_py', label: 'Python', category: 'Skill', level: 95, connections: ['n_django', 'n_flask', 'n_ai'] },
  { id: 'n_django', label: 'Django / Flask', category: 'Framework', level: 90, connections: ['n_py', 'n_mysql', 'n_rest'] },
  { id: 'n_rest', label: 'REST APIs', category: 'Framework', level: 92, connections: ['n_django', 'n_nextjs'] },
  { id: 'n_ai', label: 'AI & Machine Learning', category: 'Skill', level: 92, connections: ['n_py', 'n_nlp', 'n_deep'] },
  { id: 'n_nlp', label: 'NLP & Cosine Similarity', category: 'Skill', level: 90, connections: ['n_ai'] },
  { id: 'n_deep', label: 'LSTM & CNN', category: 'Skill', level: 88, connections: ['n_ai'] },
  { id: 'n_nextjs', label: 'Next.js & TypeScript', category: 'Framework', level: 88, connections: ['n_prisma'] },
  { id: 'n_prisma', label: 'Prisma ORM', category: 'Framework', level: 85, connections: ['n_nextjs'] },
  { id: 'n_mysql', label: 'MySQL & Databases', category: 'Platform', level: 90, connections: ['n_django', 'n_supabase'] },
  { id: 'n_supabase', label: 'Supabase & MongoDB', category: 'Platform', level: 85, connections: ['n_nextjs'] }
];

export const INITIAL_NOTIFICATIONS: SystemNotification[] = [
  { id: 'n1', title: 'Competitive Contest Upcoming', message: 'Prepare for upcoming rated rounds on LeetCode & CodeChef.', timeAgo: '1 hour ago', read: false, type: 'contest' }
];

export const INITIAL_SKILLS: SkillItem[] = [
  // Programming Languages
  { id: 'sk_1', name: 'Python', category: 'Backend', proficiency: 95 },
  { id: 'sk_2', name: 'C++', category: 'Backend', proficiency: 88 },
  { id: 'sk_3', name: 'Java', category: 'Backend', proficiency: 85 },
  { id: 'sk_4', name: 'TypeScript', category: 'Frontend', proficiency: 88 },
  { id: 'sk_5', name: 'C', category: 'Backend', proficiency: 88 },

  // Web Technologies
  { id: 'sk_6', name: 'HTML & CSS', category: 'Frontend', proficiency: 92 },
  { id: 'sk_7', name: 'JavaScript', category: 'Frontend', proficiency: 92 },
  { id: 'sk_8', name: 'Next.js', category: 'Frontend', proficiency: 88 },
  { id: 'sk_9', name: 'Django & Flask', category: 'Backend', proficiency: 90 },
  { id: 'sk_10', name: 'REST APIs', category: 'Backend', proficiency: 92 },
  { id: 'sk_11', name: 'Prisma', category: 'Backend', proficiency: 85 },

  // Databases
  { id: 'sk_12', name: 'MongoDB', category: 'Database', proficiency: 85 },
  { id: 'sk_13', name: 'MySQL', category: 'Database', proficiency: 88 },
  { id: 'sk_14', name: 'Supabase', category: 'Database', proficiency: 85 },
  { id: 'sk_15', name: 'Oracle', category: 'Database', proficiency: 82 },

  // AI / ML
  { id: 'sk_16', name: 'Artificial Intelligence & ML', category: 'AI / ML', proficiency: 92 },
  { id: 'sk_17', name: 'Natural Language Processing (NLP)', category: 'AI / ML', proficiency: 90 },
  { id: 'sk_18', name: 'Deep Learning (LSTM & CNN)', category: 'AI / ML', proficiency: 88 },
  { id: 'sk_19', name: 'TF-IDF & Cosine Similarity', category: 'AI / ML', proficiency: 92 },
  { id: 'sk_20', name: 'Speech Recognition & Semantic Analysis', category: 'AI / ML', proficiency: 86 },
  { id: 'sk_21', name: 'Scikit-Learn', category: 'AI / ML', proficiency: 88 },

  // GenAI, Tools & Data
  { id: 'sk_22', name: 'Antigravity, Cursor, Claude', category: 'Tools', proficiency: 95 },
  { id: 'sk_23', name: 'AI-Assisted Development & AI Integration', category: 'Tools', proficiency: 95 },
  { id: 'sk_24', name: 'VS Code, Git & GitHub', category: 'Tools', proficiency: 92 },
  { id: 'sk_25', name: 'Tableau & Power BI', category: 'Tools', proficiency: 82 },

  // Creative Division
  { id: 'sk_26', name: 'UI/UX Design', category: 'Creative', proficiency: 90 },
  { id: 'sk_27', name: 'Poster Designing', category: 'Creative', proficiency: 92 }
];

export const INITIAL_CERTIFICATES: CertificateItem[] = [
  { id: 'c_1', title: 'Problem Solving Through Programming in C', issuer: 'Coursera', issueDate: '2024', credentialUrl: 'https://coursera.org' },
  { id: 'c_2', title: 'DBMS', issuer: 'Cisco', issueDate: '2024', credentialUrl: 'https://cisco.com' },
  { id: 'c_3', title: 'HTML/CSS/JavaScript', issuer: 'Coursera', issueDate: '2024', credentialUrl: 'https://coursera.org' },
  { id: 'c_4', title: 'Foundation of Python', issuer: 'Cisco', issueDate: '2024', credentialUrl: 'https://cisco.com' },
  { id: 'c_5', title: 'Python Essentials 1', issuer: 'Cisco', issueDate: '2024', credentialUrl: 'https://cisco.com' },
  { id: 'c_6', title: 'Python Essentials 2', issuer: 'Cisco', issueDate: '2024', credentialUrl: 'https://cisco.com' },
  { id: 'c_7', title: 'Artificial Intelligence Essentials', issuer: 'Coursera', issueDate: '2024', credentialUrl: 'https://coursera.org' },
  { id: 'c_8', title: 'Introduction to Cybersecurity', issuer: 'Cisco', issueDate: '2024', credentialUrl: 'https://cisco.com' },
  { id: 'c_9', title: 'Machine Learning with Python', issuer: 'IBM', issueDate: '2025', credentialUrl: 'https://ibm.com' },
  { id: 'c_10', title: 'Introduction to AI', issuer: 'Google', issueDate: '2025', credentialUrl: 'https://google.com' },
  { id: 'c_11', title: 'Data Analysis', issuer: 'AWS', issueDate: '2025', credentialUrl: 'https://aws.amazon.com' },
  { id: 'c_12', title: 'Skill-Development Certifications', issuer: 'KIT', issueDate: '2024–2026', credentialUrl: 'https://kitcbe.com' }
];

export const INITIAL_BLOGS: BlogItem[] = [];

export const INITIAL_EXPERIENCE: ExperienceItem[] = [
  {
    id: 'e_1',
    company: 'Full Stack Python Developer Intern',
    role: 'Full Stack Python Developer Intern',
    startDate: 'June 2025',
    endDate: 'September 2025',
    location: 'Coimbatore, India',
    description: 'Worked with Python, Django, Flask, REST APIs, MySQL, Frontend development, Backend logic, Automation, Git, and Collaborative development.',
    highlights: [
      'Worked with Python, Django, and Flask to build responsive full-stack features and REST APIs.',
      'Engineered relational database schemas and queries using MySQL.',
      'Implemented backend logic, automation scripts, and structured debugging.',
      'Collaborated on codebases using Git following structured code review workflows.'
    ],
    skills: ['Python', 'Django', 'Flask', 'REST APIs', 'MySQL', 'Frontend development', 'Backend logic', 'Automation', 'Git']
  }
];

export const INITIAL_EDUCATION: EducationItem[] = [
  {
    id: 'ed_1',
    institution: 'Kalaignar Karunanidhi Institute of Technology, Coimbatore',
    degree: 'B.Tech – Artificial Intelligence and Data Science',
    fieldOfStudy: 'Artificial Intelligence and Data Science',
    startDate: '2024',
    endDate: 'Expected 01/2028',
    grade: 'CGPA: 8.43'
  }
];

export const INITIAL_SOCIAL_LINKS: SocialLinkItem[] = [
  { id: 'sl_gh', platform: 'GitHub', url: 'https://github.com/sri986501', icon: 'Github' },
  { id: 'sl_li', platform: 'LinkedIn', url: 'https://linkedin.com/in/sriprabanchan-vetriyazhagan', icon: 'Linkedin' },
  { id: 'sl_lc', platform: 'LeetCode', url: 'https://leetcode.com/711524bad163', icon: 'Code2' },
  { id: 'sl_cc', platform: 'CodeChef', url: 'https://codechef.com/users/sriveridevi', icon: 'Award' },
  { id: 'sl_em', platform: 'Email', url: 'mailto:kit28.24bad163@gmail.com', icon: 'Mail' }
];

export const INITIAL_RESUMES: ResumeProfile[] = [
  {
    id: 'res_main',
    title: 'Sriprabanchan V — Technical Resume',
    targetRole: 'Full Stack AI Engineer / Creative Technologist',
    templateId: 'professional',
    isDefault: true,
    createdAt: '2026-08-12',
    updatedAt: '2026-08-12',
    personalInfo: {
      fullName: 'SRIPRABANCHAN V',
      headline: 'Full Stack AI Engineer / Creative Technologist | B.Tech Artificial Intelligence and Data Science',
      email: 'kit28.24bad163@gmail.com',
      phone: '+91 6381168356',
      location: 'Coimbatore, India – 641402',
      website: 'https://github.com/sri986501',
      github: 'https://github.com/sri986501',
      linkedin: 'https://linkedin.com/in/sriprabanchan-vetriyazhagan',
      twitter: 'https://github.com/sri986501',
      summary: 'B.Tech Artificial Intelligence and Data Science student and full-stack Python/web developer with a strong foundation in data structures, algorithms, and competitive programming. Experienced in building AI-integrated products end-to-end — from database architecture through to deployed, interactive user interfaces.'
    },
    summary: 'B.Tech Artificial Intelligence and Data Science student and full-stack Python/web developer with a strong foundation in data structures, algorithms, and competitive programming. Experienced in building AI-integrated products end-to-end — from database architecture through to deployed, interactive user interfaces. Comfortable working across modern AI-assisted development tools (Antigravity, Cursor, VS Code, Claude) and cloud data platforms (MongoDB, Supabase), with additional working knowledge of BI tools such as Tableau and Power BI. Combines technical precision with creative problem-solving to design and ship functional, user-focused software.',
    education: INITIAL_EDUCATION,
    experience: INITIAL_EXPERIENCE,
    projects: INITIAL_PROJECTS,
    skills: INITIAL_SKILLS,
    certificates: INITIAL_CERTIFICATES,
    achievements: [
      { id: 'ach_1', title: '500+ LeetCode problems solved; 1400+ rating on CodeChef and LeetCode', category: 'Coding', date: '2026', description: '500+ LeetCode problems solved with 1400+ rating on CodeChef (3★) and LeetCode.', badge: 'Code2' },
      { id: 'ach_2', title: 'Top 15 Competitive Programmer', category: 'Coding', date: '2026', description: 'Top 15 among 400+ students in a college-level competitive programming competition.', badge: 'Trophy' },
      { id: 'ach_3', title: '500+ Problems Across Coding Platforms', category: 'Coding', date: '2026', description: '500+ problems solved across coding platforms.', badge: 'Award' },
      { id: 'ach_4', title: 'Participated in 50+ Global Contests', category: 'Coding', date: '2026', description: 'Participated in 50+ global competitive programming contests.', badge: 'Terminal' },
      { id: 'ach_5', title: 'Multi-Hackathon Innovation Experience', category: 'Hackathon', date: '2026', description: 'Participated in multiple AI, software and innovation-focused hackathons (Hacksphere 2.0, PLUTUS\'25 Mineral Forecasting, GHCI\'25 AI Hackathon, AMD Slingshot, BUILDATHON, and 5+ additional events), gaining experience in rapid product development, teamwork and problem-solving.', badge: 'Palette' }
    ],
    codingProfiles: [
      { id: 'cp_lc', platform: 'LeetCode', username: '711524bad163', rating: 1400, rank: '500+ Solved', url: 'https://leetcode.com/711524bad163' },
      { id: 'cp_cc', platform: 'CodeChef', username: 'sriveridevi', rating: 1400, rank: '3★ Coder', url: 'https://codechef.com/users/sriveridevi' }
    ],
    socialLinks: INITIAL_SOCIAL_LINKS,
    languages: [
      { id: 'lang_1', language: 'English', proficiency: 'Fluent' },
      { id: 'lang_2', language: 'Tamil', proficiency: 'Native' }
    ],
    references: [],
    futureGoals: [],
    sectionOrder: [
      'personalInfo',
      'summary',
      'education',
      'experience',
      'projects',
      'skills',
      'achievements',
      'certificates',
      'codingProfiles',
      'socialLinks'
    ],
    customStyles: {
      primaryColor: '#8b5cf6',
      fontFamily: 'Inter',
      fontSize: 'normal'
    }
  }
];
