export type SkillCategory =
  | 'All'
  | 'Programming'
  | 'Frontend'
  | 'Backend'
  | 'Android'
  | 'AI/ML'
  | 'Databases and Geospatial'
  | 'Developer Tools';

export interface SkillItem {
  name: string;
  category: Exclude<SkillCategory, 'All'>;
  context: string;
  iconKey: string;
}

export type ProjectCategory = 'All' | 'Android' | 'AI/ML' | 'Full-Stack' | 'Web & Extensions';

export interface ProjectItem {
  id: string;
  title: string;
  tagline: string;
  category: Exclude<ProjectCategory, 'All'>;
  description: string;
  features: string[];
  technologies: string[];
  image: string;
  imageAlt: string;
  githubUrl?: string;
  liveDemoUrl?: string;
  teamMembers?: string[];
  featured?: boolean;
}

export interface AchievementItem {
  id: string;
  event: string;
  year: string;
  outcome: string;
  summary: string;
  highlights: string[];
}

export interface JourneyStep {
  id: string;
  index: string;
  title: string;
  domain: string;
  summary: string;
  technologies: string[];
}

export const profileConfig = {
  fullName: 'Shreyas Bajeerao Khabale',
  shortName: 'Shreyas Khabale',
  headline: 'Building Intelligent Solutions Through Code.',
  subtitle: 'Information Technology Student | Software Developer | AI/ML Enthusiast',
  institution: 'MIT Academy of Engineering (MITAOE)',
  academicYear: 'Second-Year B.Tech Information Technology',
  intro:
    'I design and build practical software systems spanning decentralized Android mesh networks, geospatial analytics platforms, and applied AI/ML tools.',
  availabilityText: 'Open to hackathons & collaborative software builds',
  githubUrl: 'https://github.com/ShreyasKhabale',
  githubUsername: 'ShreyasKhabale',
  email: 'shreyaskhabale07@gmail.com' as string,
  emailPlaceholder: 'shreyaskhabale07@gmail.com',
  linkedinUrl: 'https://www.linkedin.com/in/shreyas-khabale-a77a81437/' as string,
  linkedinPlaceholder: 'linkedin.com/in/shreyas-khabale-a77a81437',
  unstopUrl: 'https://unstop.com/u/shreykha10703' as string,
  focusAreas: [
    'AI & Machine Learning Systems',
    'Android Mesh Networking',
    'Full-Stack Web Engineering',
    'Geospatial & GIS Platforms',
  ],
} as const;

export const aboutContent = {
  lead: 'I am a second-year B.Tech Information Technology student at MIT Academy of Engineering (MITAOE), focused on software engineering, artificial intelligence, machine learning, Android development, and full-stack web applications.',
  secondary:
    'My work centers on turning technical concepts into dependable software—bridging low-level systems thinking, geospatial and backend data architectures, and intuitive user interfaces through hands-on experimentation and team collaboration.',
  approach: [
    {
      number: '01',
      title: 'Building Practical Software Solutions',
      detail:
        'Designing tools that address tangible problems—from offline emergency communication to structured resume evaluation and environmental resource mapping.',
    },
    {
      number: '02',
      title: 'Exploring Emerging Technologies',
      detail:
        'Investigating peer-to-peer connectivity APIs, edge workers, geospatial databases, and modern NLP pipelines to select the right architecture for each constraint.',
    },
    {
      number: '03',
      title: 'Developing Real-World Applications',
      detail:
        'Shipping end-to-end applications across mobile, browser extensions, and full-stack web services with working APIs and persistent storage.',
    },
    {
      number: '04',
      title: 'Collaborative Projects & Hackathons',
      detail:
        'Working alongside peers in iterative sprints and competitive hackathons to scope, architect, and deliver functional prototypes under tight timelines.',
    },
    {
      number: '05',
      title: 'Learning Through Implementation',
      detail:
        'Treating every build as an engineering experiment—validating assumptions directly through code, testing edge cases, and refining architecture.',
    },
  ],
};

export const skillCategories: SkillCategory[] = [
  'All',
  'Programming',
  'Frontend',
  'Backend',
  'Android',
  'AI/ML',
  'Databases and Geospatial',
  'Developer Tools',
];

export const skillsData: SkillItem[] = [
  // Programming
  { name: 'Python', category: 'Programming', context: 'APIs, NLP & ML workflows', iconKey: 'python' },
  { name: 'C', category: 'Programming', context: 'Foundational systems & logic', iconKey: 'c' },
  { name: 'C++', category: 'Programming', context: 'Algorithms & problem solving', iconKey: 'cpp' },

  // Frontend
  { name: 'HTML', category: 'Frontend', context: 'Semantic web structure', iconKey: 'html' },
  { name: 'CSS', category: 'Frontend', context: 'Responsive layouts & styling', iconKey: 'css' },
  { name: 'JavaScript', category: 'Frontend', context: 'Interactive web & extensions', iconKey: 'js' },
  { name: 'React', category: 'Frontend', context: 'Component-driven UIs', iconKey: 'react' },
  { name: 'Next.js', category: 'Frontend', context: 'Full-stack React architecture', iconKey: 'nextjs' },

  // Backend
  { name: 'Flask', category: 'Backend', context: 'Lightweight Python services', iconKey: 'flask' },
  { name: 'FastAPI', category: 'Backend', context: 'High-speed typed Python APIs', iconKey: 'fastapi' },
  { name: 'REST APIs', category: 'Backend', context: 'Structured client-server contracts', iconKey: 'api' },

  // Android
  { name: 'Kotlin', category: 'Android', context: 'Modern Android development', iconKey: 'kotlin' },
  { name: 'Jetpack Compose', category: 'Android', context: 'Declarative native UI', iconKey: 'compose' },
  { name: 'Material 3', category: 'Android', context: 'Adaptive mobile design system', iconKey: 'material' },

  // AI/ML
  { name: 'NLP', category: 'AI/ML', context: 'Text extraction & keyword analysis', iconKey: 'nlp' },
  { name: 'Scikit-learn', category: 'AI/ML', context: 'Classification & prediction models', iconKey: 'sklearn' },
  { name: 'AI Integration', category: 'AI/ML', context: 'Applied LLM & chat API workflows', iconKey: 'ai' },

  // Databases and Geospatial
  { name: 'PostgreSQL', category: 'Databases and Geospatial', context: 'Relational data modeling', iconKey: 'postgres' },
  { name: 'Neon', category: 'Databases and Geospatial', context: 'Serverless Postgres hosting', iconKey: 'neon' },
  { name: 'PostGIS', category: 'Databases and Geospatial', context: 'Spatial queries & GIS layers', iconKey: 'postgis' },

  // Developer Tools
  { name: 'Git', category: 'Developer Tools', context: 'Version control & branching', iconKey: 'git' },
  { name: 'GitHub', category: 'Developer Tools', context: 'Collaboration & code hosting', iconKey: 'github' },
  { name: 'Android Studio', category: 'Developer Tools', context: 'Mobile IDE & device debugging', iconKey: 'androidstudio' },
  { name: 'Replit', category: 'Developer Tools', context: 'Rapid prototyping & deployment', iconKey: 'replit' },
  { name: 'Google AI Studio', category: 'Developer Tools', context: 'AI prototyping & model workflows', iconKey: 'aistudio' },
  { name: 'Cloudflare Workers', category: 'Developer Tools', context: 'Edge compute & API routing', iconKey: 'cloudflare' },
  { name: 'Excel', category: 'Developer Tools', context: 'Structured data analysis', iconKey: 'excel' },
];

export const projectCategories: ProjectCategory[] = [
  'All',
  'Android',
  'Full-Stack',
  'AI/ML',
  'Web & Extensions',
];

export const projectsData: ProjectItem[] = [
  {
    id: 'disaster-mesh',
    title: 'DisasterMesh',
    tagline: 'Smart Disaster Communication Network Using Mesh Networking',
    category: 'Android',
    description:
      'An Android-based decentralized emergency communication application designed to enable SOS communication and message relaying between nearby devices.',
    features: [
      'Nearby device discovery',
      'SOS messaging',
      'Automatic message relay',
      'Multi-hop communication',
      'Duplicate message prevention',
      'Acknowledgement-based delivery',
      'Pending message storage and retry',
      'Emergency notification system',
      'Planned offline maps and location sharing',
    ],
    technologies: ['Kotlin', 'Jetpack Compose', 'Android', 'Google Nearby Connections'],
    image: '/src/assets/images/project_disastermesh_1795764609170.jpg',
    imageAlt: 'Isometric visualization of decentralized peer-to-peer mesh network nodes over dark terrain',
    githubUrl: 'https://github.com/ShreyasKhabale/DisasterMesh',
    featured: true,
  },
  {
    id: 'greenmap',
    title: 'GreenMap',
    tagline: 'GIS and Machine Learning-Based Renewable Energy Analysis Platform',
    category: 'Full-Stack',
    description:
      'A geospatial platform designed for renewable energy assessment using GIS and machine learning.',
    features: [
      'Geospatial analysis',
      'Wind resource analysis',
      'Regional assessment',
      'Backend API integration',
      'PostgreSQL and PostGIS database architecture',
    ],
    technologies: ['React', 'FastAPI', 'Python', 'PostgreSQL', 'Neon', 'PostGIS'],
    image: '/src/assets/images/project_greenmap_1795764609326.jpg',
    imageAlt: 'Dark geospatial topographic terrain visualization with cyan wind resource vector lines',
  },
  {
    id: 'ai-resume-analyzer',
    title: 'AI Resume Analyzer',
    tagline: 'Intelligent ATS Evaluation & Career Compatibility Platform',
    category: 'AI/ML',
    description:
      'An AI-powered resume evaluation platform that helps users improve their resumes and understand their job compatibility.',
    features: [
      'ATS score',
      'Skill extraction',
      'Job-role prediction',
      'Keyword analysis',
      'Resume improvement suggestions',
      'PDF/DOCX upload',
    ],
    technologies: ['React', 'Flask', 'Python', 'NLP', 'Scikit-learn'],
    image: '/src/assets/images/project_resume_ai_1795764609365.jpg',
    imageAlt: 'Smoked glass document layers scanned by cyan optical lines and NLP vector nodes',
    liveDemoUrl: 'https://resume-insight-ai--jarviscyb07.replit.app/',
    teamMembers: ['Kartik Vijay Gawande', 'Om Farate'],
  },
  {
    id: 'ai-adaptive-ui',
    title: 'AI Adaptive UI',
    tagline: 'AI-Assisted Browser Extension for Adaptive Web Interfaces',
    category: 'Web & Extensions',
    description:
      'An AI-assisted browser extension designed to improve website interaction through adaptive interface capabilities.',
    features: [
      'Browser extension',
      'AI-powered integration',
      'Chat API integration',
      'UI customization',
      'Dark mode support',
    ],
    technologies: ['JavaScript', 'HTML', 'CSS', 'Cloudflare Workers', 'AI APIs'],
    image: '/src/assets/images/project_adaptive_ui_1795764609200.jpg',
    imageAlt: 'Layered smoked glass browser interface panels adapting to dark mode with cyan edge lighting',
  },
  {
    id: 'techify',
    title: 'Techify / Tecthify',
    tagline: 'Web-Based Technical Problem-Solving Application',
    category: 'Web & Extensions',
    description:
      'A web-based technical problem-solving application incorporating AI/ML-oriented functionality.',
    features: [
      'Web-based technical problem-solving workflow',
      'AI/ML-oriented functionality',
      'Responsive browser interface',
    ],
    technologies: ['HTML', 'CSS', 'JavaScript', 'AI/ML'],
    image: '/src/assets/images/project_techify_1795764609946.jpg',
    imageAlt: 'Modular brushed charcoal blocks connected to a cyan geometric core via algorithmic pathways',
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: 'claude-firsthack-2026',
    event: 'Claude FirstHack 2026',
    year: '2026',
    outcome: 'Reached Round 3',
    summary:
      'Collaborated with a team to conceptualize, engineer, and iterate on practical AI-driven software solutions across competitive evaluation rounds.',
    highlights: [
      'Participated with a collaborative engineering team',
      'Successfully progressed to Round 3',
      'Focused on building practical AI and software solutions',
    ],
  },
];

export const journeyData: JourneyStep[] = [
  {
    id: 'android-dev',
    index: '01',
    title: 'Android Application Development',
    domain: 'Mobile & Peer-to-Peer Systems',
    summary:
      'Built native Android applications with Kotlin, Jetpack Compose, and Material 3, including decentralized Nearby Connections communication in DisasterMesh.',
    technologies: ['Kotlin', 'Jetpack Compose', 'Material 3', 'Nearby Connections'],
  },
  {
    id: 'fullstack-dev',
    index: '02',
    title: 'Full-Stack Web Development',
    domain: 'Client Architecture & Web Interfaces',
    summary:
      'Developed responsive single-page and multi-view applications using React, Next.js, semantic HTML, CSS, and modern JavaScript.',
    technologies: ['React', 'Next.js', 'JavaScript', 'HTML/CSS'],
  },
  {
    id: 'aiml-dev',
    index: '03',
    title: 'AI/ML Application Development',
    domain: 'NLP & Applied Machine Learning',
    summary:
      'Implemented natural language processing pipelines, skill extraction, role prediction with Scikit-learn, and AI API integrations for interactive tools.',
    technologies: ['Python', 'NLP', 'Scikit-learn', 'AI APIs'],
  },
  {
    id: 'backend-db',
    index: '04',
    title: 'Backend & Database Integration',
    domain: 'Relational & Geospatial Data',
    summary:
      'Structured relational and spatial schemas using PostgreSQL, Neon, and PostGIS to support regional GIS analysis and renewable energy assessment.',
    technologies: ['PostgreSQL', 'Neon', 'PostGIS'],
  },
  {
    id: 'api-deploy',
    index: '05',
    title: 'API Development & Deployment',
    domain: 'Services & Edge Routing',
    summary:
      'Built RESTful backend services with FastAPI and Flask alongside edge-deployed logic using Cloudflare Workers and Replit.',
    technologies: ['FastAPI', 'Flask', 'REST APIs', 'Cloudflare Workers'],
  },
  {
    id: 'collab-dev',
    index: '06',
    title: 'Collaborative Project Development',
    domain: 'Team Engineering Workflows',
    summary:
      'Co-engineered multi-module projects like AI Resume Analyzer alongside teammates using Git and GitHub version-control workflows.',
    technologies: ['Git', 'GitHub', 'Team Collaboration'],
  },
  {
    id: 'hackathon-participation',
    index: '07',
    title: 'Hackathon Participation',
    domain: 'Rapid Prototyping & Iteration',
    summary:
      'Competed in Claude FirstHack 2026 with a team, advancing to Round 3 while delivering practical AI-oriented software under time constraints.',
    technologies: ['Claude FirstHack 2026', 'Round 3', 'Rapid Prototyping'],
  },
];
