export interface GalleryPosterPreview {
  id: string;
  title: string;
  category: string;
  imageSrc: string;
  clientContext: string;
  dateOrVenue: string;
  description: string;
  tags: string[];
  isAuthentic: boolean;
}

export interface GalleryRowItem {
  id: string;
  number: string;
  title: string;
  description: string;
  categoryTags: string[];
  imageSrc: string;
  imageAlt: string;
  actionLabel: string;
  detailCategory: string;
  storyHeading: string;
  storySubheading: string;
  storyBody: string[];
  keyHighlights: { label: string; value: string }[];
  posters?: GalleryPosterPreview[];
}

export const EDITORIAL_GALLERY_ROWS: GalleryRowItem[] = [
  {
    id: 'posters',
    number: '01',
    title: 'POSTER DESIGN',
    description: 'Visual communication, poster concepts, promotional artwork and design experiments.',
    categoryTags: ['POSTER DESIGN', 'VISUAL COMM', 'PROMO ART', 'CANVA & DIGITAL ART'],
    imageSrc: '/assets/posters/band-unknown-audition.jpg',
    imageAlt: 'Authentic Band Unknown Auditions Poster Design by Sriprabanchan V',
    actionLabel: 'VIEW STORY',
    detailCategory: 'VISUAL COMMUNICATION // CANVA & GRAPHICS',
    storyHeading: 'Translating Energy & Purpose into Visual Impact',
    storySubheading: 'Real poster designs created for campus bands, corporate consulting, and traditional ceremonies.',
    storyBody: [
      'Visual design is an extension of structured engineering thinking. I craft promotional artwork, event creatives, and brand materials that command immediate attention while preserving information hierarchy.',
      'From energetic distressed typography for rock band auditions at Kalaignar Karunanidhi Institute of Technology (KIT) to sleek corporate service flyers for Lazeno Consultancy Services and intricate heritage wedding invitations, every piece is tuned for its specific audience.'
    ],
    keyHighlights: [
      { label: 'Campus Creatives', value: 'Band Unknown 2026 Auditions (KIT Coimbatore)' },
      { label: 'Corporate Collateral', value: 'Lazeno Consultancy Services B2B Flyer' },
      { label: 'Traditional Art', value: 'Jawahar Weds Duraiyarasi Royal Peacock Invitation' },
      { label: 'Design Medium', value: 'Canva, Digital Typography & Vector Composition' }
    ],
    posters: [
      {
        id: 'p-band',
        title: 'BAND UNKNOWN AUDITIONS',
        category: 'CAMPUS EVENTS',
        imageSrc: '/assets/posters/band-unknown-audition.jpg',
        clientContext: 'KIT-Coimbatore (Kalaignarkarunanidhi Institute of Technology)',
        dateOrVenue: 'KIT Auditorium • Free Registration with QR Scan',
        description: 'High-octane college rock band audition poster featuring distressed concert typography, live stage silhouettes, and crimson atmospheric lighting.',
        tags: ['ROCK AUDITION', 'KIT COIMBATORE', 'QR INTEGRATION', 'DISTRESSED TYPE'],
        isAuthentic: true
      },
      {
        id: 'p-lazeno',
        title: 'LAZENO CONSULTANCY SERVICES',
        category: 'CORPORATE B2B',
        imageSrc: '/assets/posters/lazeno-consultancy.png',
        clientContext: 'Lazeno Consultancy Services',
        dateOrVenue: 'Corporate Marketing Campaign • lazenoconsultancyservice.com',
        description: 'Professional agency flyer presenting core digital transformation offerings (SMM, SEO, Creative Content & Video Production) structured for executive client trust.',
        tags: ['CORPORATE FLYER', 'AGENCY BRANDING', 'MARKETING', 'B2B CONVERSION'],
        isAuthentic: true
      },
      {
        id: 'p-wedding',
        title: 'JAWAHAR WEDS DURAIYARASI',
        category: 'HERITAGE CELEBRATION',
        imageSrc: '/assets/posters/wedding-invitation-peacock.jpg',
        clientContext: 'Traditional Tamil Nadu Wedding Celebration',
        dateOrVenue: 'Chidambara Ramajayam Kalyana Mandapam • Muthupet',
        description: 'Traditional Indian wedding invitation centered on a hand-composed peacock illustration with vibrant plumage framed by a floral arch and palatial architecture.',
        tags: ['WEDDING INVITATION', 'ROYAL PEACOCK', 'CULTURAL ART', 'HERITAGE TYPE'],
        isAuthentic: true
      }
    ]
  },
  {
    id: 'uiux',
    number: '02',
    title: 'UI/UX & VISUAL IDEAS',
    description: 'Interface concepts, layouts, interaction ideas, and digital experiences.',
    categoryTags: ['UI/UX ARCHITECTURE', 'INTERACTION', 'ERGONOMICS', 'DESIGN SYSTEMS'],
    imageSrc: '/images/non-tech/design-composition.jpg',
    imageAlt: 'Editorial UI/UX and Digital Interaction Design Systems',
    actionLabel: 'EXPLORE IDEAS',
    detailCategory: 'PRODUCT DESIGN // ERGONOMICS & INTERACTION',
    storyHeading: 'How I Think About Modern Interfaces',
    storySubheading: 'Design is not just how it looks — it is how intuitively human intent translates into digital actions.',
    storyBody: [
      'I approach UI/UX from both a developer and designer perspective. Great interfaces combine invisible architecture, predictable mental models, and tactile micro-feedback.',
      'My focus centers on high-readability typography hierarchy, accessible color contrast, responsive grid layouts, and eliminating cognitive friction so digital products feel natural, fast, and effortless.'
    ],
    keyHighlights: [
      { label: 'Layout Architecture', value: 'Swiss grid balance, spatial rhythm & intentional whitespace' },
      { label: 'Interaction Physics', value: 'Sub-100ms visual confirmation and responsive hover states' },
      { label: 'Accessibility', value: 'Keyboard focus indicators, WCAG contrast & motion controls' },
      { label: 'Product Thinking', value: 'Subtracting noise until only functional clarity remains' }
    ]
  },
  {
    id: 'gaming',
    number: '03',
    title: 'GAMING & INTERESTS',
    description: 'Games and interests that are genuinely part of my personal life.',
    categoryTags: ['STRATEGIC GAMING', 'DECISION MATRIX', 'COGNITIVE REFLEX', 'PROBLEM SOLVING'],
    imageSrc: '/images/non-tech/gaming-tactical-hud.jpg',
    imageAlt: 'Strategic Gaming and Tactical Decision HUD',
    actionLabel: 'VIEW COGNITIVE HUD',
    detailCategory: 'FREE TIME PURSUITS // STRATEGIC DISCIPLINES',
    storyHeading: 'Gaming as a Cognitive Training Ground',
    storySubheading: 'Strategic thinking, rapid decision making, emotional endurance, and adaptation under pressure.',
    storyBody: [
      'Gaming is a genuine part of my personal life. Beyond recreation, fast-paced and strategy-driven games cultivate essential problem-solving traits that directly influence how I write software and collaborate in teams.',
      'Managing volatile match conditions reinforces rapid decision making. Solving intricate puzzle bottlenecks teaches patience and persistence. And adapting to changing opponents develops tactical flexibility when project requirements shift.'
    ],
    keyHighlights: [
      { label: 'Strategy // 01', value: 'Anticipate multiple moves ahead and evaluate constraints before acting' },
      { label: 'Decisions // 02', value: 'Decisive clarity under changing conditions beats hesitation' },
      { label: 'Patience // 03', value: 'Emotional endurance and steady iteration without tilting under friction' },
      { label: 'Adaptability // 04', value: 'Continuous recalibration when the meta or landscape shifts' }
    ]
  },
  {
    id: 'startup',
    number: '04',
    title: 'STARTUP JOURNEY',
    description: 'My startup idea, founder story, brand identity, product vision, and confirmed progress.',
    categoryTags: ['SKILLVERSE AI', 'FOUNDER STORY', 'LEARNING OS', 'ACTIVE PROTOTYPE'],
    imageSrc: '/images/non-tech/section-ink-transition.jpg',
    imageAlt: 'SkillVerse AI Startup Vision and Founder Blueprint',
    actionLabel: 'READ FOUNDER STORY',
    detailCategory: 'VENTURE BLUEPRINT // SKILLVERSE AI',
    storyHeading: 'SkillVerse AI — Reimagining Technical Learning',
    storySubheading: 'An AI-Powered Learning Operating System built for personalized, gamified coding and engineering growth.',
    storyBody: [
      'The traditional learning path for aspiring engineers often lacks real-time guidance, gamified feedback loops, and actionable progress tracking. SkillVerse AI is my ongoing startup vision designed to solve this exact bottleneck.',
      'Conceived as an adaptive Learning Operating System, the platform combines interactive coding challenges, streak rewards, and intelligent progress tracking backed by a robust database schema.',
      'Confirmed Progress: The project is currently in its active architectural and prototype phase (built on Next.js 14, TypeScript, and Prisma). Core APIs and curriculum schemas are being iterated before public developer preview. No fabricated revenue or false traction — just dedicated engineering execution.'
    ],
    keyHighlights: [
      { label: 'Venture Name', value: 'SkillVerse AI (Learning Operating System)' },
      { label: 'Founder & Builder', value: 'Sriprabanchan V' },
      { label: 'Core Architecture', value: 'Next.js 14, TypeScript, Prisma & AI Integration' },
      { label: 'Current Status', value: 'Architectural Prototype & Development Phase' }
    ]
  },
  {
    id: 'journey',
    number: '05',
    title: 'MY JOURNEY',
    description: 'Personal growth, teamwork, leadership, college activities, and future ambitions.',
    categoryTags: ['B.TECH AI & DS', 'ICPC AMBASSADOR', '7+ HACKATHONS', 'CREATIVE TECH'],
    imageSrc: '/images/non-tech/vision-abstract-accent.jpg',
    imageAlt: 'Sriprabanchan V Journey, Hackathons, and Leadership',
    actionLabel: 'VIEW JOURNEY',
    detailCategory: 'PERSONAL MILESTONES // LEADERSHIP & ACADEMICS',
    storyHeading: 'Building at the Intersection of Logic & Art',
    storySubheading: 'From competitive programming arenas to collegiate leadership, hackathons, and design direction.',
    storyBody: [
      'I am a B.Tech Artificial Intelligence and Data Science student at Kalaignar Karunanidhi Institute of Technology (KIT), Coimbatore. My journey is shaped by a hunger to learn, test ideas under pressure, and turn concepts into practical reality.',
      'Serving as an ICPC Ambassador, I actively encourage peers to embrace algorithmic rigor and competitive programming benchmarks. Across 7+ hackathons and sprints (including Hacksphere 2.0, PLUTUS\'25, and GHCI\'25), I have stepped into fast-paced arenas to build working software alongside diverse teams.',
      'My ultimate ambition is to become a Full Stack AI Engineer who bridges deep computational intelligence with human-centered, aesthetically memorable digital experiences.'
    ],
    keyHighlights: [
      { label: 'Institution', value: 'KIT Coimbatore — B.Tech AI & Data Science (2024–2028)' },
      { label: 'Ambassadorship', value: 'ICPC Ambassador — Algorithmic outreach & contest awareness' },
      { label: 'Hackathons', value: '7+ Sprints (Hacksphere 2.0, PLUTUS’25, GHCI’25, BUILDATHON)' },
      { label: 'Future Horizon', value: 'Deploying high-reliability, user-centric AI systems' }
    ]
  }
];

export const WORLD_CLOCK_ZONES = [
  { city: 'LONDON', zone: 'Europe/London' },
  { city: 'NEW YORK', zone: 'America/New_York' },
  { city: 'LOS ANGELES', zone: 'America/Los_Angeles' },
  { city: 'BRISBANE', zone: 'Australia/Brisbane', isHighlighted: true },
  { city: 'SYDNEY', zone: 'Australia/Sydney' },
  { city: 'TOKYO', zone: 'Asia/Tokyo' },
  { city: 'BERLIN', zone: 'Europe/Berlin' },
];
