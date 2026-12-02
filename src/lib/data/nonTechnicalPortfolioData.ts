export interface CreativeSkillItem {
  name: string;
  category: string;
  description: string;
}

export interface GamingConcept {
  name: string;
  description: string;
}

export interface PersonalityTraitItem {
  name: string;
  desc: string;
}

export interface UiUxPrincipleItem {
  title: string;
  desc: string;
}

export const NON_TECHNICAL_DATA = {
  hero: {
    badge: 'NON-TECHNICAL DIMENSION',
    headline: 'More Than Just Code.',
    supportingLine: 'Creative Thinker. Designer. Gamer. Collaborator.',
    description:
      "I'm a curious and creative person who enjoys learning new technologies, building useful projects, and exploring new ideas. Along with technology, I'm interested in poster designing and visual creativity. I enjoy participating in hackathons, competitions, and college activities where I can learn, collaborate, and challenge myself.",
    personalityLabels: [
      'Curious',
      'Creative',
      'Adaptable',
      'Responsible',
      'Ambitious',
      'Problem Solver',
    ],
    ctaPrimary: 'EXPLORE CREATIVE WORK',
    ctaSecondary: 'SWITCH TO TECHNICAL',
  },

  about: {
    eyebrow: '01 / ABOUT ME',
    sectionTitle: 'Curiosity & Purpose.',
    quote: '“Turning ideas into practical and meaningful experiences.”',
    statement:
      "I'm a curious and creative person who enjoys learning new technologies, building useful projects, and exploring new ideas. Along with technology, I'm interested in poster designing and visual creativity. I enjoy participating in hackathons, competitions, and college activities where I can learn, collaborate, and challenge myself.",
    personality: [
      {
        name: 'Curious',
        desc: 'Always asking questions, seeking deep understanding, and exploring new concepts.',
      },
      {
        name: 'Creative',
        desc: 'Approaching problems with visual imagination, fresh perspectives, and thoughtful design.',
      },
      {
        name: 'Adaptable',
        desc: 'Adjusting quickly and calmly when conditions pivot or sprint requirements evolve.',
      },
      {
        name: 'Responsible',
        desc: 'Taking full ownership of commitments, collaborative deadlines, and final quality.',
      },
      {
        name: 'Ambitious',
        desc: 'Setting high personal standards and consistently striving to create work that matters.',
      },
      {
        name: 'Problem Solver',
        desc: 'Untangling ambiguous challenges into clear, structured, and actionable steps.',
      },
    ] as PersonalityTraitItem[],
  },

  creativeSkills: {
    eyebrow: '02 / CREATIVE SKILLS',
    sectionTitle: 'Creative & Visual Skills.',
    description:
      'Visual design disciplines and presentation capabilities focused on clarity and impact.',
    skills: [
      'Poster Designing',
      'Visual Design',
      'UI/UX Ideas',
      'Creative Branding',
      'Content Presentation',
      'Canva-based Design',
    ],
  },

  posterDesign: {
    eyebrow: '03 / POSTER DESIGN',
    sectionTitle: 'Designing Ideas Into Visuals.',
    quote:
      '“I enjoy creating posters and promotional designs that make information visually attractive while keeping the message clear and professional.”',
    emptyStateMessage:
      'Poster showcase in progress. Verified graphic assets placed in /public/assets/posters/ will be displayed here automatically.',
    posters: [
      {
        id: 'p-band',
        title: 'BAND UNKNOWN AUDITION',
        imageSrc: '/assets/posters/band-unknown-audition.jpg',
        category: 'CAMPUS EVENT',
      },
      {
        id: 'p-lazeno',
        title: 'LAZENO CONSULTANCY SERVICES',
        imageSrc: '/assets/posters/lazeno-consultancy.png',
        category: 'MARKETING FLYER',
      },
      {
        id: 'p-wedding',
        title: 'JAWAHAR WEDS DURAIYARASI',
        imageSrc: '/assets/posters/wedding-invitation-peacock.jpg',
        category: 'ROYAL INVITATION',
      },
    ],
  },

  uiux: {
    eyebrow: '04 / UI / UX',
    sectionTitle: 'Clarity, Hierarchy & Communication.',
    quote:
      '“I’m interested in how a product looks, feels and communicates with users. I care about clarity, visual hierarchy and making experiences easy to understand.”',
    principles: [
      {
        title: 'Clarity',
        desc: 'Removing clutter and cognitive friction so core interactions remain effortless and intuitive.',
      },
      {
        title: 'Visual Hierarchy',
        desc: 'Guiding user attention through disciplined typographic scale, spatial contrast, and intentional rhythm.',
      },
      {
        title: 'User Understanding',
        desc: 'Structuring information architecture so complex ideas become straightforward and pleasant to navigate.',
      },
    ] as UiUxPrincipleItem[],
  },

  gaming: {
    eyebrow: '05 / GAMING & HOBBIES',
    sectionTitle: 'Game On.',
    quote:
      '“I genuinely spend my free time gaming. Gaming helps me improve strategic thinking, decision-making, patience, problem-solving and the ability to adapt quickly.”',
    concepts: [
      {
        name: 'Strategy',
        description: 'Anticipating turns ahead, assessing trade-offs, and mapping cohesive execution paths.',
      },
      {
        name: 'Decision-Making',
        description: 'Making rapid, reasoned choices under dynamic and time-sensitive conditions.',
      },
      {
        name: 'Patience',
        description: 'Remaining composed, disciplined, and persistent through complex, iterative challenges.',
      },
      {
        name: 'Problem-Solving',
        description: 'Breaking down defensive puzzles and identifying alternative angles to reach objectives.',
      },
      {
        name: 'Adaptability',
        description: 'Pivoting tactics smoothly whenever situational rules or enemy patterns shift.',
      },
    ] as GamingConcept[],
  },

  activities: {
    eyebrow: '06 / HACKATHONS & EVENTS',
    sectionTitle: 'Hackathons & Events.',
    description:
      'Participation in competitive build sprints, university symposiums, and innovation workshops.',
    events: [
      'Hacksphere 2.0',
      'PLUTUS’25 Mineral Forecasting',
      'GHCI’25 AI Hackathon',
      'AMD Slingshot',
      'BUILDATHON',
      'Sprintathon',
      'Technical events and workshops',
    ],
  },

  teamwork: {
    eyebrow: '07 / TEAMWORK & COMMUNICATION',
    sectionTitle: 'How I Work In Teams.',
    statement:
      '“In a team, I like understanding the shared goal, taking responsibility for my part, helping teammates when needed, and contributing ideas that improve the final result.”',
    communicationTopics: [
      'Team Discussions',
      'Presentations',
      'Explaining Ideas',
      'Project Demonstrations',
      'Event Coordination',
      'Collaboration',
    ],
  },

  community: {
    eyebrow: '08 / COMMUNITY',
    sectionTitle: 'Community & Outreach.',
    statement:
      '“I have been involved in ICPC Ambassador-related activities, with an interest in promoting competitive programming and increasing awareness of ICPC opportunities among students.”',
  },

  strengthsAndGrowth: {
    eyebrow: '09 / STRENGTHS & PERSONAL GROWTH',
    strengthsTitle: 'Core Strengths',
    strengths: [
      'Problem-Solving',
      'Adaptability',
      'Creativity',
      'Willingness to Learn',
      'Consistency',
      'Responsibility',
    ],
    growthTitle: 'Personal Growth',
    growthStatement:
      '“I’m working on improving my communication and public-speaking confidence through presentations, project demonstrations, team discussions and event activities.”',
  },

  careerVision: {
    eyebrow: '10 / CAREER VISION & STATEMENT',
    sectionTitle: 'Where I’m Going.',
    statement:
      '“Over the next 2–3 years, I want to grow professionally, contribute to meaningful products, strengthen my communication and collaboration skills, and take on greater responsibility.”',
    finalStatement: '“I bring ideas to life through curiosity, creativity and collaboration.”',
  },
};
