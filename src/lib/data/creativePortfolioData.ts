export interface PersonalityTrait {
  id: string;
  name: string;
  subtitle: string;
  description: string;
  iconName: string;
  color: string;
  borderGlow: string;
}

export interface CreativeSkill {
  id: string;
  title: string;
  category: string;
  description: string;
  deliverables: string[];
  iconName: string;
  badge: string;
}

export interface PosterItem {
  id: string;
  title: string;
  category: 'EVENTS' | 'HACKATHONS' | 'TECHNICAL' | 'SOCIAL' | 'CREATIVE' | 'MARKETING';
  concept: string;
  headline: string[];
  highlightColor: string;
  gradient: string;
  description: string;
  tags: string[];
  imageSrc?: string;
  fileName?: string;
  specs: {
    ratio: string;
    focus: string;
    medium: string;
  };
  isAuthentic?: boolean;
  clientOrContext?: string;
  keyDetails?: string[];
}

export interface DesignPrinciple {
  id: string;
  title: string;
  hook: string;
  explanation: string;
  demoType: 'layout' | 'ux' | 'hierarchy' | 'interaction' | 'accessibility' | 'simplicity';
}

export interface GamingPrinciple {
  id: string;
  title: string;
  quote: string;
  takeaway: string;
  iconName: string;
  telemetry: string;
}

export interface EventTimelineItem {
  id: string;
  title: string;
  category: string;
  tagline: string;
  focus: string;
  role: string;
  badge: string;
}

export const CREATIVE_DATA = {
  hero: {
    badge: 'DIMENSION II • BEYOND CODE',
    headline: 'More Than Just Code.',
    subHeadline: 'Developer. Designer. Gamer. Problem Solver. Creator.',
    description:
      'I enjoy turning ideas into technology, designs and experiences — combining technical thinking with creativity and curiosity.',
    ctaPrimary: 'EXPLORE CREATIVE WORK',
    ctaSecondary: 'SWITCH TO TECH MODE',
  },

  about: {
    sectionTitle: 'WHO I AM',
    eyebrow: '01 / PERSONAL ESSENCE',
    leadQuote: '“Turning ideas into practical and meaningful experiences.”',
    bodyText:
      'I’m a curious and creative person who enjoys learning new technologies, building useful projects, and exploring new ideas. Along with technology, I’m interested in poster designing and visual creativity. I enjoy participating in hackathons, competitions, and college activities where I can learn, collaborate, and challenge myself. I always try to turn ideas into something practical and meaningful.',
    tags: [
      'Curious',
      'Creative',
      'Adaptable',
      'Responsible',
      'Ambitious',
      'Problem Solver',
    ],
  },

  personality: {
    sectionTitle: 'How I Work',
    eyebrow: '02 / CORE OPERATING TRAITS',
    traits: [
      {
        id: 'curious',
        name: 'CURIOUS',
        subtitle: 'Never stop asking why & exploring what’s next',
        description:
          'Driven to understand foundational mechanisms, explore modern paradigms, and continuously teach myself new tech stacks and creative tools.',
        iconName: 'Compass',
        color: '#A855F7',
        borderGlow: 'rgba(168, 85, 247, 0.4)',
      },
      {
        id: 'creative',
        name: 'CREATIVE',
        subtitle: 'Design is another way of structured thinking',
        description:
          'Approaching engineering challenges with visual imagination, thoughtful user empathy, and distinctive aesthetic composition.',
        iconName: 'Palette',
        color: '#EC4899',
        borderGlow: 'rgba(236, 72, 153, 0.4)',
      },
      {
        id: 'adaptable',
        name: 'ADAPTABLE',
        subtitle: 'Thriving in unpredictable, fast sprints',
        description:
          'Quick to pivot when circumstances shift, learn new frameworks on the fly, and calibrate strategies to deliver high results.',
        iconName: 'Zap',
        color: '#38BDF8',
        borderGlow: 'rgba(56, 189, 248, 0.4)',
      },
      {
        id: 'responsible',
        name: 'RESPONSIBLE',
        subtitle: 'Full ownership from concept to final delivery',
        description:
          'Holding high accountability for team tasks, code quality, design assets, and delivering commitments on time without excuses.',
        iconName: 'ShieldCheck',
        color: '#10B981',
        borderGlow: 'rgba(16, 185, 129, 0.4)',
      },
      {
        id: 'ambitious',
        name: 'AMBITIOUS',
        subtitle: 'Hungry to build scalable, high-impact systems',
        description:
          'Constantly challenging myself in competitive programming, hackathons, and complex technical projects that push my limits.',
        iconName: 'Target',
        color: '#F59E0B',
        borderGlow: 'rgba(245, 158, 11, 0.4)',
      },
      {
        id: 'problem-solver',
        name: 'PROBLEM SOLVER',
        subtitle: 'Untangling friction with pragmatic elegance',
        description:
          'Breaking intimidating algorithmic bottlenecks and user interface complexities into clean, understandable, and modular steps.',
        iconName: 'Cpu',
        color: '#6366F1',
        borderGlow: 'rgba(99, 102, 241, 0.4)',
      },
    ] as PersonalityTrait[],
  },

  skills: {
    sectionTitle: 'Beyond Coding',
    eyebrow: '03 / CREATIVE ARSENAL',
    subtitle: 'Where visual design, ergonomics, and communication intersect with technical thinking.',
    items: [
      {
        id: 'poster-design',
        title: 'Poster Designing',
        category: 'Visual Identity',
        description: 'Creating high-impact posters and promotional artwork with structured typography and commanding spatial balance.',
        deliverables: ['Event Posters', 'Hackathon Creatives', 'Typography Art'],
        iconName: 'FileImage',
        badge: 'Core Creative',
      },
      {
        id: 'visual-design',
        title: 'Visual Design',
        category: 'Art Direction',
        description: 'Harmonizing curated palettes, contrast, and visual rhythm to make complex information effortlessly scannable.',
        deliverables: ['Color Systems', 'Grid Layouts', 'Visual Hierarchy'],
        iconName: 'Layers',
        badge: 'Aesthetics',
      },
      {
        id: 'ui-ux-ideas',
        title: 'UI/UX Ideas',
        category: 'Product Thinking',
        description: 'Translating user requirements into fluid user journeys, intentional micro-interactions, and functional elegance.',
        deliverables: ['Wireframing', 'User Flows', 'Component States'],
        iconName: 'Layout',
        badge: 'Ergonomics',
      },
      {
        id: 'creative-branding',
        title: 'Creative Branding',
        category: 'Identity Systems',
        description: 'Crafting memorable brand identities for college initiatives, student developer communities, and hackathon teams.',
        deliverables: ['Logo Concepts', 'Style Guides', 'Event Collateral'],
        iconName: 'Sparkles',
        badge: 'Identity',
      },
      {
        id: 'content-presentation',
        title: 'Content Presentation',
        category: 'Communication',
        description: 'Structuring project demos, slide decks, and case studies so stakeholders immediately grasp technical value.',
        deliverables: ['Deck Design', 'Technical Diagrams', 'Storyboarding'],
        iconName: 'Presentation',
        badge: 'Narrative',
      },
      {
        id: 'canva-design',
        title: 'Canva-based Design',
        category: 'Rapid Prototyping',
        description: 'Leveraging agile design workflows in Canva for quick social assets, announcement banners, and event flyers.',
        deliverables: ['Social Banners', 'Club Announcements', 'Flyers'],
        iconName: 'PenTool',
        badge: 'Agile Visuals',
      },
      {
        id: 'digital-creativity',
        title: 'Digital Creativity',
        category: 'Creative Tech',
        description: 'Merging modern CSS animations, SVG manipulation, and generative AI tools to explore interactive digital aesthetics.',
        deliverables: ['Micro-animations', 'Interactive Elements', 'Generative Prompts'],
        iconName: 'Code',
        badge: 'Hybrid Edge',
      },
    ] as CreativeSkill[],
  },

  posters: {
    sectionTitle: 'Designing Ideas Into Visuals.',
    eyebrow: '04 / POSTER SHOWCASE',
    description:
      'I enjoy creating posters and promotional designs that make information visually attractive while keeping the message clear and professional.',
    categories: ['ALL', 'AUTHENTIC', 'EVENTS', 'MARKETING', 'CREATIVE', 'HACKATHONS', 'TECHNICAL'] as const,
    items: [
      {
        id: 'p-band',
        title: 'BAND UNKNOWN AUDITION',
        category: 'EVENTS',
        concept: 'High-Octane College Rock Audition Campaign',
        headline: ['TURN YOUR DREAMS', 'INTO DECIBELS'],
        highlightColor: '#EF4444',
        gradient: 'from-[#2A080C] via-[#160507] to-[#0A0506]',
        description:
          'High-voltage rock band audition promotional poster engineered for KIT-Coimbatore (Kalaignarkarunanidhi Institute of Technology). Features distressed concert typography, live stage silhouettes with crimson floodlights, electric guitar iconography, and QR code integration for instant free registration.',
        tags: ['CAMPUS AUDITIONS', 'KIT COIMBATORE', 'ROCK BAND', 'CANVA & DIGITAL ART'],
        imageSrc: '/assets/posters/band-unknown-audition.jpg',
        fileName: 'band-unknown-audition.jpg',
        specs: { ratio: '4 : 5', focus: 'Concert Energy & Fast Signups', medium: 'Canva & Graphic Design' },
        isAuthentic: true,
        clientOrContext: 'KIT-Coimbatore (Band Unknown 2026)',
        keyDetails: [
          'Venue: KIT Auditorium',
          'Date & Time: 10.09.2026 at 03:00 PM',
          'Free Registration with QR Code scan',
          'Lead Contacts: Jas Abishek, Carolin Mary, Pragadeeswar'
        ]
      },
      {
        id: 'p-lazeno',
        title: 'LAZENO CONSULTANCY SERVICES',
        category: 'MARKETING',
        concept: 'Corporate Digital Growth & Agency Marketing Flyer',
        headline: ['LET LCS HANDLE NOISE', 'YOU FOCUS ON BUSINESS'],
        highlightColor: '#38BDF8',
        gradient: 'from-[#0A1A2F] via-[#071120] to-[#050B14]',
        description:
          'Professional corporate flyer designed for Lazeno Consultancy Services. Employs a crisp two-column marketing layout presenting the core digital transformation offerings — Social Media Marketing, SEO, Creative Content & Design, and Video Production & Editing — tailored for business-to-business client trust.',
        tags: ['CORPORATE FLYER', 'MARKETING POSTER', 'AGENCY BRANDING', 'CANVA DESIGN'],
        imageSrc: '/assets/posters/lazeno-consultancy.png',
        fileName: 'lazeno-consultancy.png',
        specs: { ratio: '4 : 5', focus: 'B2B Client Conversion & Trust', medium: 'Canva & Commercial Layout' },
        isAuthentic: true,
        clientOrContext: 'Lazeno Consultancy Services',
        keyDetails: [
          'Core Services: SMM, SEO, Creative Design, Video Editing',
          'Strategic Tagline: "Your Partner in Digital Growth Option"',
          'Direct Contact: +91 76048 89478',
          'Web Portal: lazenoconsultancyservice.com'
        ]
      },
      {
        id: 'p-wedding',
        title: 'JAWAHAR WEDS DURAIYARASI',
        category: 'CREATIVE',
        concept: 'Traditional Royal Peacock Wedding Celebration',
        headline: ['TOGETHER WITH', 'THEIR FAMILIES'],
        highlightColor: '#10B981',
        gradient: 'from-[#08201B] via-[#051411] to-[#030B09]',
        description:
          'Exquisite traditional Indian wedding invitation artwork designed for Jawahar & Duraiyarasi. Centered around a majestic hand-composed peacock illustration with vibrant plumage, framed by a delicate bougainvillea floral arch and palatial architectural silhouettes, harmonizing heritage beauty with modern digital balance.',
        tags: ['WEDDING INVITATION', 'ROYAL PEACOCK', 'CULTURAL DESIGN', 'HERITAGE TYPOGRAPHY'],
        imageSrc: '/assets/posters/wedding-invitation-peacock.jpg',
        fileName: 'wedding-invitation-peacock.jpg',
        specs: { ratio: '4 : 5', focus: 'Heritage Grace & Family Celebration', medium: 'Digital Illustration & Canva' },
        isAuthentic: true,
        clientOrContext: 'Wedding Celebration (Tamil Nadu)',
        keyDetails: [
          'Ceremony Date: Wednesday, May 27, 2026 at 11:00 AM',
          'Venue: Chidambara Ramajayam Kalyana Mandapam',
          'Location: Bank Street, Muthupet, Tamil Nadu',
          'Art Focus: Classical Peacock & Floral Architecture'
        ]
      },
      {
        id: 'p1',
        title: 'BUILDATHON POSTER',
        category: 'HACKATHONS',
        concept: 'Kinetic Hackathon Sprint',
        headline: ['BUILD', 'PUSH', 'INNOVATE'],
        highlightColor: '#A77CF2',
        gradient: 'from-[#171226] via-[#100D1A] to-[#0A090F]',
        description:
          'Kinetic typography and architectural grid balance engineered for event impact and intensive tech hackathon sprints.',
        tags: ['EVENT CREATIVE', 'POSTER DESIGN', 'TYPOGRAPHY'],
        imageSrc: '/assets/posters/buildathon-poster.png',
        fileName: 'buildathon-poster.png',
        specs: { ratio: '4 : 5', focus: 'Action & Urgency', medium: 'Canva & Vector Art' },
        isAuthentic: false,
      },
      {
        id: 'p2',
        title: 'AI MEETS DESIGN',
        category: 'TECHNICAL',
        concept: 'Algorithmic Aesthetics',
        headline: ['AI', 'MEETS', 'DESIGN'],
        highlightColor: '#38BDF8',
        gradient: 'from-[#0C1A24] via-[#09131C] to-[#080B0F]',
        description:
          'Translating neural network topologies and vector fields into luminous generative posters that explain machine intelligence visually.',
        tags: ['NEURAL ART', 'CONCEPTUAL', 'DARK MODE'],
        imageSrc: '/assets/posters/ai-meets-design.png',
        fileName: 'ai-meets-design.png',
        specs: { ratio: '1 : 1', focus: 'AI & Geometry', medium: 'Digital Composition' },
        isAuthentic: false,
      },
      {
        id: 'p3',
        title: 'MAKE IT USEFUL',
        category: 'CREATIVE',
        concept: 'Functional Product Design',
        headline: ['MAKE', 'IT', 'USEFUL'],
        highlightColor: '#FB923C',
        gradient: 'from-[#22150E] via-[#160E0A] to-[#0B0907]',
        description:
          'Design systems and micro-interactions that distill engineering complexity into ergonomic, comfortable utility.',
        tags: ['UI/UX POSTER', 'PHILOSOPHY', 'MINIMALISM'],
        imageSrc: '/assets/posters/make-it-useful.png',
        fileName: 'make-it-useful.png',
        specs: { ratio: '1 : 1', focus: 'Product Ergonomics', medium: 'Swiss Grid System' },
        isAuthentic: false,
      },
      {
        id: 'p4',
        title: 'IDEA → PRODUCT',
        category: 'SOCIAL',
        concept: 'From Blueprint to Reality',
        headline: ['IDEA', '→', 'PRODUCT'],
        highlightColor: '#60A5FA',
        gradient: 'from-[#0E1626] via-[#0A101C] to-[#080A0E]',
        description:
          'Structuring abstract technical blueprints into tangible product narratives and deployed architectures.',
        tags: ['PRODUCT NARRATIVE', 'VISION', 'TECH CULTURE'],
        imageSrc: '/assets/posters/idea-product.png',
        fileName: 'idea-product.png',
        specs: { ratio: '16 : 9', focus: 'Execution Flow', medium: 'Vector Layout' },
        isAuthentic: false,
      },
      {
        id: 'p5',
        title: 'HACKSPHERE 2.0',
        category: 'EVENTS',
        concept: 'National Developer Arena',
        headline: ['INNOVATE', 'COLLABORATE', 'DEPLOY'],
        highlightColor: '#34D399',
        gradient: 'from-[#0D1E16] via-[#091510] to-[#060D0A]',
        description:
          'High-voltage poster creative engineered for college hackathon registration outreach and team registrations.',
        tags: ['COLLEGE EVENT', 'CAMPAIGN', 'HIGH IMPACT'],
        imageSrc: '/assets/posters/hacksphere-poster.png',
        fileName: 'hacksphere-poster.png',
        specs: { ratio: '4 : 5', focus: 'National Reach', medium: 'Event Collateral' },
        isAuthentic: false,
      },
      {
        id: 'p6',
        title: 'PLUTUS’25 HORIZON',
        category: 'TECHNICAL',
        concept: 'Mineral Intelligence Challenge',
        headline: ['MINERAL', 'DATA', 'FORECAST'],
        highlightColor: '#F472B6',
        gradient: 'from-[#220E1A] via-[#170A12] to-[#0D060A]',
        description:
          'Visual poster encapsulating deep data analytics and geographic mineral prediction modeling for technical symposiums.',
        tags: ['SYMPOSIUM', 'ANALYTICS', 'GEOSPATIAL'],
        imageSrc: '/assets/posters/plutus-poster.png',
        fileName: 'plutus-poster.png',
        specs: { ratio: '4 : 5', focus: 'Machine Learning', medium: 'Poster Suite' },
        isAuthentic: false,
      },
    ] as PosterItem[],
  },

  uiux: {
    sectionTitle: 'How I Think About Design',
    eyebrow: '05 / DESIGN PHILOSOPHY',
    quote:
      'I’m interested in UI/UX because I care about how a product looks, feels and communicates with users — not just whether the code works.',
    concepts: [
      {
        id: 'layout',
        title: 'Layout',
        hook: 'Invisible Architecture',
        explanation: 'Balancing structural grids with intentional whitespace to let content breathe naturally.',
        demoType: 'layout',
      },
      {
        id: 'ux',
        title: 'User Experience',
        hook: 'Frictionless Journeys',
        explanation: 'Minimizing cognitive fatigue by designing expected paths and transparent state transitions.',
        demoType: 'ux',
      },
      {
        id: 'hierarchy',
        title: 'Visual Hierarchy',
        hook: 'Eye Guidance',
        explanation: 'Controlling scale, weight, and tint so the human eye immediately identifies what matters most.',
        demoType: 'hierarchy',
      },
      {
        id: 'interaction',
        title: 'Interaction',
        hook: 'Tactile Feedback',
        explanation: 'Crafting responsive hover physics and micro-transitions that confirm user intent pleasantly.',
        demoType: 'interaction',
      },
      {
        id: 'accessibility',
        title: 'Accessibility',
        hook: 'Inclusive by Default',
        explanation: 'Ensuring readable contrast, semantic labels, keyboard focus, and respect for motion limits.',
        demoType: 'accessibility',
      },
      {
        id: 'simplicity',
        title: 'Simplicity',
        hook: 'Subtract Until Perfect',
        explanation: 'Removing decorative noise so the functional message and user goal remain crystal clear.',
        demoType: 'simplicity',
      },
    ] as DesignPrinciple[],
  },

  gaming: {
    sectionTitle: 'Game On.',
    eyebrow: '06 / THE STRATEGIST’S WORKBENCH',
    supportingText:
      'I genuinely spend my free time gaming. Gaming helps me develop strategic thinking, decision-making, patience, problem-solving and the ability to adapt quickly.',
    principles: [
      {
        id: 'g-strategy',
        title: 'STRATEGY',
        quote: 'Think before making the next move.',
        takeaway:
          'Anticipating multiple moves ahead, evaluating resource constraints, and mapping out pathfinding before committing.',
        iconName: 'Compass',
        telemetry: 'PLAN // 01',
      },
      {
        id: 'g-decision',
        title: 'DECISION MAKING',
        quote: 'Choose quickly when the situation changes.',
        takeaway:
          'Under volatile match conditions, decisive clarity beats hesitation. Assess options rapidly, commit, and pivot cleanly.',
        iconName: 'Zap',
        telemetry: 'REACT // 02',
      },
      {
        id: 'g-patience',
        title: 'PATIENCE',
        quote: 'Good results often require persistence.',
        takeaway:
          'Difficult boss fights and intricate puzzles require emotional endurance and steady iteration without tilting.',
        iconName: 'Hourglass',
        telemetry: 'ENDURE // 03',
      },
      {
        id: 'g-problem',
        title: 'PROBLEM SOLVING',
        quote: 'Find different ways around obstacles.',
        takeaway:
          'When frontal assaults fail, look for alternative mechanics, hidden synergies, and creative angles.',
        iconName: 'BrainCircuit',
        telemetry: 'SOLVE // 04',
      },
      {
        id: 'g-adaptability',
        title: 'ADAPTABILITY',
        quote: 'Adjust when the situation changes.',
        takeaway:
          'Meta changes and opponent tactics demand continuous re-tuning rather than rigid attachment to old patterns.',
        iconName: 'RefreshCw',
        telemetry: 'PIVOT // 05',
      },
    ] as GamingPrinciple[],
  },

  events: {
    sectionTitle: 'Where I Show Up.',
    eyebrow: '07 / HACKATHONS & COMPETITIONS',
    subtitle: 'Stepping into competitive arenas to test ideas under time constraints alongside ambitious developers.',
    timeline: [
      {
        id: 'ev-1',
        title: 'Hacksphere 2.0',
        category: 'National Hackathon',
        tagline: 'Rapid Prototype Engineering Sprint',
        focus: 'Full-stack application architecture and end-to-end integration.',
        role: 'Problem Solver & Full Stack Developer',
        badge: 'Hackathon',
      },
      {
        id: 'ev-2',
        title: 'PLUTUS’25 Mineral Forecasting',
        category: 'Data & AI Challenge',
        tagline: 'Predictive Mineral Analytics & Forecasting',
        focus: 'Machine learning feature pipelines and mathematical validation.',
        role: 'AI / ML Contributor',
        badge: 'Analytics',
      },
      {
        id: 'ev-3',
        title: 'GHCI’25 AI Hackathon',
        category: 'AI Hackathon',
        tagline: 'Generative AI & Intelligent Systems',
        focus: 'Building real-world utility models and generative assistant logic.',
        role: 'AI Prototype Builder',
        badge: 'GenAI',
      },
      {
        id: 'ev-4',
        title: 'AMD Slingshot',
        category: 'Technical Challenge',
        tagline: 'High Performance & System Optimization',
        focus: 'Efficient algorithms and hardware-aware software design.',
        role: 'Algorithmic Developer',
        badge: 'Hardware/Compute',
      },
      {
        id: 'ev-5',
        title: 'BUILDATHON',
        category: 'Product Sprint',
        tagline: 'Zero-to-One Product Deployment',
        focus: 'Translating conceptual problems into shipped web products.',
        role: 'Full Stack & UI Lead',
        badge: 'Product',
      },
      {
        id: 'ev-6',
        title: 'Sprintathon',
        category: 'Time-boxed Build',
        tagline: 'Extreme Rapid Development Sprint',
        focus: 'High-speed problem solving and agile team coordination.',
        role: 'Core Contributor',
        badge: 'Speed Sprint',
      },
      {
        id: 'ev-7',
        title: 'Technical Events & Symposia',
        category: 'College Competitions',
        tagline: 'Paper Presentations & Code Contests',
        focus: 'Sharing technical methodologies, code sprints, and presentations.',
        role: 'Presenter & Competitor',
        badge: 'Technical',
      },
      {
        id: 'ev-8',
        title: 'Competitive Programming Events',
        category: 'Algorithms Arena',
        tagline: 'Contests Across LeetCode, CodeChef, & Campus',
        focus: '50+ timed contests solving data structure bottlenecks under pressure.',
        role: 'Competitor',
        badge: 'Algorithms',
      },
    ] as EventTimelineItem[],
  },

  activities: {
    sectionTitle: 'Beyond Academics',
    eyebrow: '08 / CAMPUS & ACTIVITY COLLAGE',
    intro:
      'College life is a testing ground for curiosity, collaboration, and learning how to deliver results in diverse environments.',
    categories: [
      {
        name: 'Hackathons',
        desc: 'Weekend sprints with teammates turning blank repositories into working software.',
        icon: 'Terminal',
      },
      {
        name: 'Coding Competitions',
        desc: 'Testing algorithm speed and optimization limits in live environments.',
        icon: 'Code2',
      },
      {
        name: 'Technical Events',
        desc: 'Organizing and participating in collegiate symposiums and coding contests.',
        icon: 'Cpu',
      },
      {
        name: 'Workshops',
        desc: 'Exploring emerging AI libraries, full-stack tools, and developer workflows.',
        icon: 'GraduationCap',
      },
      {
        name: 'Poster Designing',
        desc: 'Directing the visual identity for college technical events and announcements.',
        icon: 'Palette',
      },
      {
        name: 'Event Activities',
        desc: 'Active involvement in event logistics, agenda execution, and technical coordination.',
        icon: 'Calendar',
      },
      {
        name: 'Project Development',
        desc: 'Independent and peer-led software projects solving practical campus and real needs.',
        icon: 'Boxes',
      },
      {
        name: 'Community Activities',
        desc: 'Helping peers grasp competitive programming paradigms and hackathon opportunities.',
        icon: 'Users',
      },
    ],
  },

  leadership: {
    sectionTitle: 'Taking Responsibility',
    eyebrow: '09 / OWNERSHIP & EXECUTION',
    text:
      'I have been involved in college technical activities, hackathons and event-related work where I have contributed to planning, coordination, communication and execution. I’m comfortable taking responsibility for a task and making sure it gets completed properly.',
    pillars: [
      {
        title: 'Planning & Scoping',
        desc: 'Defining clear milestones, assigning deliverables, and anticipating bottlenecks early.',
      },
      {
        title: 'Communication & Alignment',
        desc: 'Keeping teammates synchronized with clear technical expectations and open updates.',
      },
      {
        title: 'Execution & Follow-Through',
        desc: 'Staying committed through difficult debug cycles until the solution is fully deployed.',
      },
    ],
  },

  teamwork: {
    sectionTitle: 'How I Work With People',
    eyebrow: '10 / COLLABORATION BLUEPRINT',
    text:
      'In a team, I usually take the role of a problem-solver and contributor. I like understanding the overall goal, taking responsibility for my part, helping teammates when needed, and contributing ideas that can improve the final result.',
    workflow: [
      { step: '01', title: 'Align on Vision', desc: 'Understanding the overarching problem and target deliverable.' },
      { step: '02', title: 'Own the Hard Part', desc: 'Taking responsibility for core logic, tricky bugs, and UI refinement.' },
      { step: '03', title: 'Support Peers', desc: 'Assisting teammates with debugging, integration, and design alignment.' },
      { step: '04', title: 'Deliver Cohesively', desc: 'Ensuring code and visuals fuse seamlessly before final handoff.' },
    ],
  },

  communication: {
    sectionTitle: 'Communication',
    eyebrow: '11 / EXPRESSING COMPLEX IDEAS',
    text:
      'I’m comfortable with team discussions, technical presentations, explaining ideas, project demonstrations, event coordination and communicating with teammates.',
    channels: [
      { title: 'Team Discussions', desc: 'Constructive brainstorming and architectural debates.' },
      { title: 'Technical Presentations', desc: 'Translating system design and model accuracy for audiences.' },
      { title: 'Project Demonstrations', desc: 'Live walkthroughs focusing on user value and reliability.' },
      { title: 'Event Coordination', desc: 'Aligning organizers, participants, and timeline logistics.' },
      { title: 'Explaining Ideas', desc: 'Demystifying algorithmic concepts for peers.' },
      { title: 'Collaboration', desc: 'Clear asynchronous Git reviews and project messaging.' },
    ],
  },

  community: {
    sectionTitle: 'Building With the Community',
    eyebrow: '12 / ICPC & DEVELOPER OUTREACH',
    headline: 'Promoting competitive programming and algorithmic excellence.',
    text:
      'I have been involved in ICPC Ambassador-related activities, with an interest in promoting competitive programming and increasing awareness of ICPC opportunities among students.',
    focusAreas: [
      'Encouraging student participation in global competitive programming benchmarks.',
      'Organizing introductory problem-solving guidance and algorithmic awareness sessions.',
      'Fostering a culture of consistency, analytical thinking, and contest stamina.',
    ],
  },

  achievements: {
    sectionTitle: 'Milestones & Proven Work',
    eyebrow: '13 / ACHIEVEMENT WALL',
    subtitle: 'Proven outcomes driven by curiosity, collaboration, and continuous personal growth.',
    stats: [
      { value: '7+', label: 'Hackathons & Sprints', highlight: 'Hacksphere, PLUTUS, GHCI & More' },
      { value: 'ICPC', label: 'Ambassador Involvement', highlight: 'Student Outreach & Awareness' },
      { value: '6', label: 'Core Personality Strengths', highlight: 'Problem Solving & Adaptability' },
      { value: 'Design', label: 'Visual & Poster Thinking', highlight: 'Clarity, Hierarchy & Layouts' },
      { value: 'Teams', label: 'Collaborative Projects', highlight: 'Cross-functional Team Sprints' },
      { value: 'Events', label: 'Campus Coordination', highlight: 'Technical Forums & Workshops' },
      { value: 'Growth', label: 'Public Speaking Focus', highlight: 'Presentations & Demonstrations' },
      { value: 'Gaming', label: 'Cognitive Strategy Hobby', highlight: 'Patience & Strategic Decisions' },
    ],
  },

  motivation: {
    sectionTitle: 'What Keeps Me Building?',
    eyebrow: '14 / THE INNER DRIVE',
    text:
      'I’m motivated by the process of turning an idea into something real. Learning a new technology, solving a difficult problem, creating a good design, or seeing a project actually work gives me a lot of satisfaction. Challenges motivate me because they push me to learn something I didn’t know before.',
    keywords: ['LEARN', 'BUILD', 'CREATE', 'SOLVE', 'IMPROVE'],
  },

  strengths: {
    sectionTitle: 'Core Strengths',
    eyebrow: '15 / COMPETENCIES',
    list: [
      { name: 'PROBLEM SOLVING', desc: 'Deconstructing ambiguous blockers into verifiable code.' },
      { name: 'ADAPTABILITY', desc: 'Fast learning curve in modern tooling and sprint shifts.' },
      { name: 'CREATIVITY', desc: 'Visual intuition paired with mathematical and code logic.' },
      { name: 'WILLINGNESS TO LEARN', desc: 'Constant curiosity across machine learning and system craft.' },
      { name: 'CONSISTENCY', desc: 'Day-in, day-out algorithm practice and sustained project stamina.' },
      { name: 'RESPONSIBILITY', desc: 'Deep reliability and transparent ownership of outcomes.' },
    ],
  },

  growth: {
    sectionTitle: 'Always Improving.',
    eyebrow: '16 / EVOLVING TRAJECTORY',
    focusArea: 'Advanced communication and public speaking.',
    message:
      'I’m becoming more comfortable explaining my ideas clearly to different people through presentations, project demonstrations, team discussions and event activities.',
    roadmap: [
      { step: 'Comfortable', label: 'Team Discussions & Ideation' },
      { step: 'Active', label: 'Project Demos & Code Reviews' },
      { step: 'Expanding', label: 'Technical Presentations & Speaking' },
      { step: 'Target', label: 'Conference Talks & Global Tech Leadership' },
    ],
  },

  careerVision: {
    sectionTitle: 'Where I’m Going.',
    eyebrow: '17 / FUTURE HORIZON',
    text:
      'Over the next 2–3 years, I want to grow professionally, contribute to meaningful products, strengthen my communication and collaboration skills, and take on greater responsibility.',
    trajectory: [
      { phase: 'NOW', desc: 'Creative design, competitive algorithms & AI exploration' },
      { phase: 'LEARN', desc: 'Deepening user experience, communication & visual craft' },
      { phase: 'BUILD', desc: 'Deploying high-reliability, user-centric experiences' },
      { phase: 'EXPERIENCE', desc: 'Gaining industry scale, teamwork & project ownership' },
      { phase: 'LEAD', desc: 'Taking full ownership of meaningful collaborative products' },
    ],
  },

  differentiator: {
    sectionTitle: 'My Edge',
    eyebrow: '18 / THE DUAL ADVANTAGE',
    text:
      'I think my biggest difference is the combination of technical and creative skills. I’m not interested only in writing code; I also care about how a product looks, feels and communicates with users.',
    formula: [
      { label: 'CURIOSITY', color: 'from-[#EF4444] to-[#DC2626]' },
      { label: 'CREATIVITY', color: 'from-[#F87171] to-[#EF4444]' },
      { label: 'PROBLEM SOLVING', color: 'from-[#B91C1C] to-[#991B1B]' },
      { label: 'DESIGN', color: 'from-[#DC2626] to-[#7F1D1D]' },
      { label: 'COLLABORATION', color: 'from-[#EF4444] to-[#B91C1C]' },
    ],
    closingStatement:
      'I turn ideas into meaningful experiences by combining curiosity, creativity, and collaboration.',
  },
};
