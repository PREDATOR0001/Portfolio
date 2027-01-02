import type { ArchitectureLayer } from '../components/ArchitectureDiagram';

export type SkillCategory =
  | 'Frontend'
  | 'Backend'
  | 'Database'
  | 'AI'
  | 'Cloud & Tools'
  | 'Testing';

export interface SkillGroup {
  name: string;
  category: SkillCategory;
  summary: string;
  items: string[];
  accent: string;
}

export type ProjectCategory =
  | 'AI & SaaS'
  | 'Full-Stack'
  | 'Systems & Platforms';

export type MockupVariant =
  | 'recruitment'
  | 'reclaim'
  | 'queue'
  | 'asset-vault'
  | 'mivlo'
  | 'mentorship'
  | 'automotive'
  | 'comparison';

export type ProjectStatus = 'Live' | 'Demo' | 'In Development' | 'Archived';

export interface Project {
  id: string;
  slug: string;
  title: string;
  subtitle: string;
  category: ProjectCategory;
  status: ProjectStatus;
  featured?: boolean;
  year: string;
  role: string;
  summary: string;
  description: string;
  problemStatement: string;
  proposedSolution: string;
  architectureSummary: string;
  architectureLayers: ArchitectureLayer[];
  keyFeatures: string[];
  myContribution: string[];
  technicalChallenges: string[];
  implementationDetails: string[];
  results: string[];
  metrics: { label: string; value: string }[];
  tech: string[];
  liveUrl?: string;
  repoUrl?: string;
  previewImage?: string;
  previewAlt?: string;
  accentColor: string;
  mockupVariant: MockupVariant;
}

export interface ExperienceItem {
  id: string;
  type: 'work' | 'education';
  role: string;
  organization: string;
  period: string;
  location: string;
  description: string;
  achievements: string[];
  tech: string[];
}

export type CredentialType =
  | 'Specialization'
  | 'Training Program'
  | 'Course Completion'
  | 'Practical Lab';

export type CredentialCategory =
  | 'Cloud & DevOps'
  | 'Programming'
  | 'Data & AI'
  | 'Cybersecurity & Networking'
  | 'Software Testing & QA'
  | 'Professional Development';

export interface CertificationItem {
  title: string;
  issuer: string;
  filterGroup: 'Google' | 'IBM' | 'Cisco' | 'University of Michigan' | 'Udemy';
  credentialType: CredentialType;
  category: CredentialCategory;
  issued?: string;
  sortDate: string;
  credentialId?: string;
  verificationUrl?: string;
  featured?: boolean;
  skills: string[];
}

export interface ServiceItem {
  id: string;
  title: string;
  description: string;
  deliverables: string[];
  accent: string;
}

export type AvailabilityStatus =
  | 'open-to-opportunities'
  | 'available-for-freelance'
  | 'currently-unavailable'
  | 'hidden';

export const AVAILABILITY_CONFIG: Record<
  Exclude<AvailabilityStatus, 'hidden'>,
  { label: string; dotClass: string; pulse: boolean; badgeClass: string }
> = {
  'open-to-opportunities': {
    label: 'Open to Opportunities',
    dotClass: 'bg-[#24D6B1]',
    pulse: true,
    badgeClass:
      'border-[#24D6B1]/30 bg-[#24D6B1]/10 text-[#0d9478] dark:text-[#24D6B1]',
  },
  'available-for-freelance': {
    label: 'Available for Freelance',
    dotClass: 'bg-[#765BFF]',
    pulse: true,
    badgeClass:
      'border-[#765BFF]/30 bg-[#765BFF]/10 text-[#6446ff] dark:text-[#a896ff]',
  },
  'currently-unavailable': {
    label: 'Currently Unavailable',
    dotClass: 'bg-slate-400',
    pulse: false,
    badgeClass:
      'border-slate-300/80 bg-slate-100 text-slate-600 dark:border-white/15 dark:bg-white/[0.04] dark:text-[#A3ADC2]',
  },
};

export interface StatItem {
  label: string;
  value: number;
  suffix: string;
  detail: string;
}

export const portfolioData = {
  profile: {
    name: 'Aditya Kumar Gupta',
    initials: 'AG',
    handle: '@adi46528',
    identityLine: 'Full Stack Developer | Software Developer | AI Enthusiast',
    headlineRoles: [
      'Full Stack Developer',
      'Software Developer',
      'AI Enthusiast',
      'SaaS Product Builder',
    ],
    heroHeading: 'Building Intelligent Products & Digital Experiences.',
    heroDescription:
      "I'm a Full Stack Developer focused on building modern SaaS platforms, intelligent applications and scalable digital products.",
    aboutParagraphs: [
      'Full Stack Developer with hands-on experience designing, developing, and deploying scalable web applications and SaaS platforms using React.js, TypeScript, Node.js, Express.js, and PostgreSQL. Skilled in building RESTful APIs, implementing secure authentication and role-based access control (RBAC), integrating third-party services, and developing AI-powered features using Google Gemini. Experienced in subscription billing, database management, application testing, and AWS EC2 deployment, with a strong focus on building secure, maintainable, and user-centric applications.',
    ],
    location: 'Greater Noida, Uttar Pradesh, India',
    timezone: 'UTC+5:30 / IST',
    ianaTimezone: 'Asia/Kolkata',
    availabilityStatus: 'open-to-opportunities' as AvailabilityStatus,
    email: 'adityakrgupta.work@gmail.com',
    web3formsAccessKey: import.meta.env.VITE_WEB3FORMS_ACCESS_KEY || '',
    contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
    socials: {
      github: import.meta.env.VITE_GITHUB_URL || 'https://github.com/PREDATOR0001',
      linkedin: import.meta.env.VITE_LINKEDIN_URL || 'https://www.linkedin.com/in/aditya-kumar--gupta/',
    },
    currentFocus: [
      'AI-powered SaaS workflows with Google Gemini & prompt engineering',
      'Contract-first TypeScript architectures with Drizzle ORM & PostgreSQL',
      'Production RBAC, Razorpay subscription billing & AWS EC2 ops',
    ],
  },

  stats: [
    {
      label: 'Software Products',
      value: 8,
      suffix: '',
      detail: 'SaaS, AI, real-time & full-stack platforms',
    },
    {
      label: 'Industry Roles',
      value: 2,
      suffix: '',
      detail: 'Briptech & TechSnitch',
    },
    {
      label: 'Verified Certifications',
      value: 23,
      suffix: '',
      detail: 'Google, IBM, Cisco, UMich & Udemy',
    },
    {
      label: 'Core Technologies',
      value: 20,
      suffix: '+',
      detail: 'React, TS, Node, PostgreSQL, Gemini',
    },
  ] satisfies StatItem[],

  skillGroups: [
    {
      name: 'Frontend Engineering',
      category: 'Frontend',
      summary:
        'Building responsive, accessible interfaces, multi-role SaaS dashboards, and modern interactive web applications.',
      items: [
        'React',
        'Next.js',
        'TypeScript',
        'JavaScript',
        'HTML5',
        'CSS3',
        'Tailwind CSS',
      ],
      accent: 'from-[#765BFF] to-indigo-400',
    },
    {
      name: 'Backend & Real-Time Systems',
      category: 'Backend',
      summary:
        'Designing structured REST APIs, authentication & RBAC, payment billing webhooks, and live WebSocket / Zego real-time services.',
      items: ['Node.js', 'Express.js', 'REST APIs', 'WebSockets', 'ZEGOCLOUD', 'RBAC'],
      accent: 'from-[#24D6B1] to-emerald-500',
    },
    {
      name: 'Database & Data Layer',
      category: 'Database',
      summary:
        'Modeling normalized relational schemas, type-safe ORM queries, and legacy-to-modern database migrations.',
      items: ['PostgreSQL', 'MySQL', 'Drizzle ORM', 'Prisma', 'SQL', 'Data Migration'],
      accent: 'from-sky-400 to-indigo-500',
    },
    {
      name: 'AI & Intelligent Workflows',
      category: 'AI',
      summary:
        'Integrating LLMs into production products for intelligent matching, automated analysis, recommendations, and usage controls.',
      items: [
        'Generative AI',
        'Google Gemini API',
        'LLM Integrations',
        'Prompt Engineering',
        'AI Analysis & Matching',
      ],
      accent: 'from-fuchsia-500 to-[#765BFF]',
    },
    {
      name: 'Cloud, Integrations & Dev Tooling',
      category: 'Cloud & Tools',
      summary:
        'Deploying full-stack applications to cloud infrastructure and integrating auth, media, email, and billing providers.',
      items: [
        'AWS',
        'Git',
        'GitHub',
        'VS Code',
        'Firebase',
        'Cloudinary',
        'Razorpay',
        'Resend',
      ],
      accent: 'from-amber-400 to-orange-500',
    },
    {
      name: 'Testing & Quality Assurance',
      category: 'Testing',
      summary:
        'Ensuring reliability through end-to-end browser automation, API verification, debugging, and performance tuning.',
      items: ['Playwright', 'Selenium', 'API Testing', 'Debugging', 'SEO & Performance'],
      accent: 'from-rose-400 to-pink-500',
    },
  ] satisfies SkillGroup[],

  marqueeTech: [
    'React',
    'Next.js',
    'TypeScript',
    'JavaScript',
    'Tailwind CSS',
    'Node.js',
    'Express.js',
    'REST APIs',
    'PostgreSQL',
    'MySQL',
    'Drizzle ORM',
    'Prisma',
    'Generative AI',
    'Google Gemini API',
    'Prompt Engineering',
    'AWS',
    'Firebase',
    'Cloudinary',
    'Playwright',
    'Selenium',
    'Git & GitHub',
  ],

  projects: [
    {
      id: 'rozgaaradda',
      slug: 'rozgaaradda',
      title: 'RozgaarAdda',
      subtitle: 'AI-Powered Recruitment Platform',
      category: 'AI & SaaS',
      status: 'Live',
      featured: true,
      year: 'Oct 2026 – Present',
      role: 'Full Stack Developer',
      summary:
        'Production AI-powered recruitment platform connecting candidates and recruiters with Gemini-driven job matching, multi-role RBAC dashboards, and Razorpay subscription billing.',
      description:
        'RozgaarAdda unifies the end-to-end hiring lifecycle—from candidate discovery, profiles, resumes, saved jobs, and application tracking to recruiter pipelines and admin platform governance—powered by Google Gemini AI and deployed on AWS EC2.',
      problemStatement:
        'Traditional hiring portals create friction for both candidates and recruiters through noisy keyword search, disconnected application tracking, and manual screening workflows without clear role-based monetization controls.',
      proposedSolution:
        'Built an integrated full-stack recruitment platform combining three dedicated role workspaces (Candidate, Recruiter, Admin) with Google Gemini AI matching, automated career analysis, and entitlement-gated SaaS subscriptions.',
      architectureSummary:
        'React.js + TypeScript SPA frontend communicating with a Node.js & Express.js REST API, backed by PostgreSQL, Firebase Authentication, Google Gemini API, Cloudinary media storage, Resend transactional emails, and Razorpay billing on AWS EC2.',
      architectureLayers: [
        { stage: 'Frontend', items: ['React.js', 'TypeScript', 'Tailwind CSS', '3 RBAC Dashboards'] },
        { stage: 'Backend / API', items: ['Node.js', 'Express.js', 'REST APIs', 'Entitlement Middleware'] },
        { stage: 'Auth & Integrations', items: ['Firebase Auth', 'Google Gemini API', 'Razorpay', 'Cloudinary', 'Resend'] },
        { stage: 'Database', items: ['PostgreSQL'] },
        { stage: 'Deployment', items: ['AWS EC2'] },
      ],
      keyFeatures: [
        'AI-powered candidate-job matching, smart recommendations, candidate analysis, and resume/career tools via Google Gemini API.',
        'Role-Based Access Control (RBAC) across Candidate, Recruiter, and Admin dashboards with user/job governance.',
        'Subscription billing, plan management, feature entitlements, and usage limits powered by Razorpay.',
        'Job discovery, saved jobs, application tracking, Cloudinary resume/media uploads, and Resend notifications.',
      ],
      myContribution: [
        'Engineered full-stack SaaS features across authentication, administration, billing, and business workflows.',
        'Designed and integrated prompt-driven Google Gemini AI capabilities with usage and entitlement controls.',
        'Contributed to UI/UX modernization, SEO optimization, testing, debugging, and AWS EC2 production deployment.',
      ],
      technicalChallenges: [
        'Enforcing consistent usage limits and feature entitlements across AI endpoints and subscription tiers.',
        'Coordinating secure multi-role state transitions between Firebase Authentication and PostgreSQL RBAC records.',
      ],
      implementationDetails: [
        'Structured server-side entitlement middleware checking user plan quotas prior to invoking Gemini prompts.',
        'Integrated Razorpay webhook/verification flows with PostgreSQL plan state updates and Resend email receipts.',
      ],
      results: [
        'Live in production at www.rozgaaradda.com serving candidate, recruiter, and admin workflows.',
        'Unified AI matching, auth, media storage, email delivery, and payments in one deployable AWS EC2 stack.',
      ],
      metrics: [
        { label: 'Workspaces', value: '3 RBAC Roles' },
        { label: 'AI Engine', value: 'Google Gemini' },
        { label: 'Hosting', value: 'AWS EC2' },
      ],
      tech: [
        'React',
        'TypeScript',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Google Gemini API',
        'Firebase',
        'Razorpay',
        'Cloudinary',
        'Resend',
        'AWS EC2',
      ],
      liveUrl: 'https://www.rozgaaradda.com/',
      previewImage: '/projects/rozgaaradda.jpg',
      previewAlt: 'RozgaarAdda live recruitment marketplace landing page with job search and popular job categories',
      accentColor: '#765BFF',
      mockupVariant: 'recruitment',
    },
    {
      id: 'mentor-connect',
      slug: 'mentor-connect',
      title: 'Mentor Connect',
      subtitle: 'Mentorship & Collaboration Platform',
      category: 'Full-Stack',
      status: 'Live',
      featured: true,
      year: '2026',
      role: 'Full Stack TypeScript Engineer',
      summary:
        'Comprehensive mentorship platform connecting students and mentors with real-time WebSocket messaging, Zego-powered video calling, session scheduling, tagged notes, and resource sharing.',
      description:
        'Built with a strict end-to-end TypeScript architecture pairing React 18, Shadcn/ui (Radix UI), TanStack Query, and Wouter on the frontend with Express.js, Drizzle ORM, and Neon serverless PostgreSQL on the backend.',
      problemStatement:
        'Mentorship programs often fragment across external chat apps, separate video links, spreadsheets for scheduling, and scattered documents—making continuity and progress tracking difficult.',
      proposedSolution:
        'Created an all-in-one mentorship workspace integrating connection requests, scheduled sessions, real-time WebSocket chat with file attachments, Zego-powered video calling, tagged notes, and a learning resource library.',
      architectureSummary:
        'React 18 + Vite + TanStack Query + Shadcn/ui frontend backed by Express.js TypeScript REST + WebSocket (`ws`) server, Multer file validation, `connect-pg-simple` sessions, and Drizzle ORM on Neon serverless PostgreSQL.',
      architectureLayers: [
        { stage: 'Frontend', items: ['React 18', 'TypeScript', 'Shadcn/ui', 'TanStack Query', 'Wouter'] },
        { stage: 'Backend / API', items: ['Express.js', 'REST APIs', 'WebSocket (ws)', 'Multer'] },
        { stage: 'Auth & Integrations', items: ['connect-pg-simple', 'ZEGOCLOUD', 'Zod'] },
        { stage: 'Database', items: ['Neon PostgreSQL', 'Drizzle ORM'] },
        { stage: 'Deployment', items: ['Render', 'Vite + esbuild'] },
      ],
      keyFeatures: [
        'Student & Mentor profiles with expertise, ratings, availability, and connection request management.',
        'Real-time WebSocket messaging with file attachment support via Multer validation.',
        'Real-time 1:1 video calling powered by ZEGOCLOUD (Zego).',
        'Session scheduling with status tracking, searchable tagged notes, and categorized resource library.',
      ],
      myContribution: [
        'Architected the full-stack TypeScript codebase with shared schema definitions across client and server.',
        'Implemented custom WebSocket hooks, Zego video calling integration, and Drizzle ORM schema migrations.',
        'Built accessible Shadcn/ui + Radix UI interfaces validated with React Hook Form and Zod.',
      ],
      technicalChallenges: [
        'Synchronizing live WebSocket message delivery and Zego video call session state alongside TanStack Query cache.',
        'Maintaining strict type safety across 7 relational models (Users, Mentors, Connections, Sessions, Messages, Notes, Resources).',
      ],
      implementationDetails: [
        'Used Drizzle ORM + Drizzle Kit with Neon serverless PostgreSQL connection pooling and `connect-pg-simple` sessions.',
        'Added centralized Express error middleware and Multer multipart upload type validation.',
      ],
      results: [
        'Live on Render at mentor-connect-v1.onrender.com delivering real-time messaging, video calls, notes, and resource tracking.',
      ],
      metrics: [
        { label: 'Real-Time', value: 'WS + Zego' },
        { label: 'Database', value: 'Neon PG' },
        { label: 'Hosting', value: 'Render' },
      ],
      tech: [
        'React',
        'TypeScript',
        'Express.js',
        'PostgreSQL',
        'Drizzle ORM',
        'WebSockets',
        'ZEGOCLOUD',
        'TanStack Query',
        'Tailwind CSS',
      ],
      liveUrl: 'https://mentor-connect-v1.onrender.com/',
      previewImage: '/projects/mentor-connect.jpg',
      previewAlt: 'Mentor Connect live landing page featuring mentorship discovery, 1:1 Zego video calls, and conflict-free session booking',
      accentColor: '#24D6B1',
      mockupVariant: 'mentorship',
    },
    {
      id: 'reclaim-hub',
      slug: 'reclaim-hub',
      title: 'Reclaim Hub',
      subtitle: 'Lost-and-Found Discovery Platform',
      category: 'Systems & Platforms',
      status: 'Live',
      featured: true,
      year: '2026',
      role: 'Full Stack Systems Architect',
      summary:
        'Lost-and-found discovery platform engineered on a contract-first pnpm workspace monorepo with Express 5, OpenAPI 3.1 / Orval codegen, Drizzle ORM, and Zod v4.',
      description:
        'Reclaim Hub structures lost-and-found discovery on a modular pnpm monorepo separating deployable API services (`artifacts/api-server`) from shared libraries (`api-spec`, `api-client-react`, `api-zod`, `db`) for end-to-end type safety.',
      problemStatement:
        'Campus and community lost-and-found workflows suffer from fragmented reporting and brittle client-server API mismatches as schemas evolve.',
      proposedSolution:
        'Designed a contract-first lost-and-found platform where an OpenAPI 3.1 specification drives automated React Query hooks and Zod v4 validators alongside Drizzle ORM PostgreSQL persistence.',
      architectureSummary:
        'pnpm workspace monorepo on Node.js 24 + TypeScript 5.9 composite project references (`tsc --build`), Express 5 server bundled via esbuild CJS, Orval API codegen, and Drizzle ORM + `drizzle-zod`.',
      architectureLayers: [
        { stage: 'Frontend', items: ['React Query Hooks', '@workspace/api-client-react'] },
        { stage: 'Backend / API', items: ['Express 5', '@workspace/api-server', 'OpenAPI 3.1'] },
        { stage: 'Auth & Integrations', items: ['Orval Codegen', 'Zod v4 (@workspace/api-zod)'] },
        { stage: 'Database', items: ['PostgreSQL', 'Drizzle ORM', '@workspace/db'] },
        { stage: 'Deployment', items: ['Vercel', 'pnpm Workspaces', 'esbuild CJS'] },
      ],
      keyFeatures: [
        'OpenAPI 3.1 single-source-of-truth generating `@workspace/api-client-react` hooks and `@workspace/api-zod` schemas.',
        'Express 5 REST API server (`@workspace/api-server`) with CORS and structured validation.',
        'Drizzle ORM + PostgreSQL database package (`@workspace/db`) with `drizzle-zod` insert schemas.',
      ],
      myContribution: [
        'Structured the pnpm workspace architecture, composite TypeScript build graph, and Orval codegen pipeline.',
        'Configured Express 5 routing, Drizzle Kit schema pushing, and esbuild CJS production bundling.',
      ],
      technicalChallenges: [
        'Resolving cross-package TypeScript declarations cleanly across composite workspace dependencies.',
      ],
      implementationDetails: [
        'Configured `tsconfig.base.json` with `composite: true` and `emitDeclarationOnly` so root `tsc --build` orders builds deterministically.',
      ],
      results: [
        'Live on Vercel (reclaim-hub-xi.vercel.app) delivering privacy-first lost-and-found discovery.',
        'Eliminated manual client/server API drift through automated OpenAPI-to-React-Query & Zod codegen.',
      ],
      metrics: [
        { label: 'API Server', value: 'Express 5' },
        { label: 'Codegen', value: 'OpenAPI + Orval' },
        { label: 'Monorepo', value: 'pnpm + TS 5.9' },
      ],
      tech: [
        'TypeScript',
        'Express.js',
        'PostgreSQL',
        'Drizzle ORM',
        'Zod',
        'OpenAPI 3.1',
        'Orval',
        'React Query',
        'pnpm Workspaces',
      ],
      liveUrl: 'https://reclaim-hub-xi.vercel.app/',
      previewImage: '/projects/reclaim-hub.jpg',
      previewAlt: 'Reclaim Hub privacy-first lost and found platform landing page with item discovery and handover OTP verification',
      accentColor: '#f59e0b',
      mockupVariant: 'reclaim',
    },
    {
      id: 'token-hub',
      slug: 'token-hub',
      title: 'Token Hub',
      subtitle: 'Digital Queue Management Platform',
      category: 'Full-Stack',
      status: 'Live',
      featured: true,
      year: 'Mar 2026 – Apr 2026',
      role: 'Full Stack Developer',
      summary:
        'Full-stack digital queue management platform where vendors register and customers receive service tokens—built for use cases from small businesses to hospitals.',
      description:
        'Token Hub replaces chaotic physical waiting lines with a clean digital queue system allowing vendors to onboard and issue live numbered service tokens to customers across clinics, hospitals, and service counters.',
      problemStatement:
        'Small businesses, clinics, and hospitals often rely on paper slips or manual callouts, causing crowding and poor visibility into queue wait times.',
      proposedSolution:
        'Developed a responsive digital token issuance and queue management platform backed by Express.js and PostgreSQL for fast vendor onboarding and customer token tracking.',
      architectureSummary:
        'React.js + TypeScript + Tailwind CSS frontend paired with Node.js + Express.js REST APIs, backed by Neon serverless PostgreSQL and deployed on Render.',
      architectureLayers: [
        { stage: 'Frontend', items: ['React.js', 'TypeScript', 'Tailwind CSS'] },
        { stage: 'Backend / API', items: ['Node.js', 'Express.js', 'REST APIs'] },
        { stage: 'Database', items: ['Neon PostgreSQL'] },
        { stage: 'Deployment', items: ['Vercel', 'Render'] },
      ],
      keyFeatures: [
        'Vendor registration and service counter management.',
        'Instant digital service token issuance and live queue progression.',
        'Mobile-responsive UI adaptable from local service desks to hospital departments.',
      ],
      myContribution: [
        'Designed and built both the React + TypeScript frontend and the Node.js, Express.js, and PostgreSQL backend.',
      ],
      technicalChallenges: [
        'Ensuring sequential, conflict-free token numbering across concurrent customer token requests.',
      ],
      implementationDetails: [
        'Modeled vendor queues and token sequences cleanly in PostgreSQL with transactional Express API endpoints.',
      ],
      results: [
        'Live on Vercel & Render (token-hub-weld.vercel.app) providing digital queue management across small businesses and healthcare desks.',
      ],
      metrics: [
        { label: 'Frontend', value: 'Vercel' },
        { label: 'Database', value: 'Neon PG' },
        { label: 'Backend', value: 'Render' },
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
      liveUrl: 'https://token-hub-weld.vercel.app/',
      previewImage: '/projects/token-hub.jpg',
      previewAlt: 'Token Hub smart queue and digital token management platform landing page with interactive token dispenser',
      accentColor: '#10b981',
      mockupVariant: 'queue',
    },
    {
      id: 'asset-vault',
      slug: 'asset-vault',
      title: 'AssetVault',
      subtitle: 'Asset Management & Tracking Platform',
      category: 'Systems & Platforms',
      status: 'Live',
      featured: true,
      year: '2026',
      role: 'Full Stack Developer',
      summary:
        'Structured asset management and tracking platform designed to organize, monitor, and maintain asset lifecycles cleanly.',
      description:
        'AssetVault provides a centralized digital registry for cataloging, assigning, and tracking organizational or personal assets across their lifecycle. (Additional architectural notes and repository links will be added once published.)',
      problemStatement:
        'Tracking equipment, licenses, and physical/digital assets across spreadsheets leads to missing ownership records and outdated status visibility.',
      proposedSolution:
        'Centralized asset inventory and status tracking workflow with structured categorization and lifecycle visibility.',
      architectureSummary:
        'Designed around a modular full-stack web architecture with structured relational asset records and responsive dashboard views.',
      architectureLayers: [
        { stage: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
        { stage: 'Backend / API', items: ['Node.js', 'REST APIs'] },
        { stage: 'Database', items: ['PostgreSQL'] },
        { stage: 'Deployment', items: ['Vercel'] },
      ],
      keyFeatures: [
        'Centralized asset catalog and ownership tracking.',
        'Status lifecycle monitoring and structured category organization.',
        'Clean dashboard interface for quick lookup and auditing.',
      ],
      myContribution: [
        'Designed the platform concept, asset tracking workflow, and structured dashboard UI.',
      ],
      technicalChallenges: [
        'Keeping asset status history and assignment records clean and easy to audit at a glance.',
      ],
      implementationDetails: [
        'Case study documentation is structured for ongoing implementation updates and screenshot uploads.',
      ],
      results: [
        'Live on Vercel at asset-vault-007.vercel.app providing centralized asset management, tracking, and lifecycle visibility.',
      ],
      metrics: [
        { label: 'Category', value: 'Asset Ops' },
        { label: 'Database', value: 'PostgreSQL' },
        { label: 'Hosting', value: 'Vercel' },
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL'],
      liveUrl: 'https://asset-vault-007.vercel.app',
      previewImage: '/projects/asset-vault.jpg',
      previewAlt: 'AssetVault personal asset and private lending management landing page featuring interactive vault preview and ledger highlights',
      accentColor: '#38bdf8',
      mockupVariant: 'asset-vault',
    },
    {
      id: 'mivlo',
      slug: 'mivlo',
      title: 'Mivlo',
      subtitle: 'AI Customer Support & Knowledge Automation',
      category: 'AI & SaaS',
      status: 'In Development',
      year: '2026',
      role: 'Full Stack Developer',
      summary:
        'Multi-tenant AI customer support SaaS for training source-grounded assistants on PDFs, docs, and help centers with PostgreSQL + pgvector RAG, citations, and a Shadow DOM embed widget.',
      description:
        'Mivlo focuses on combining Generative AI capabilities with clean SaaS product architecture, responsive dashboards, and streamlined user workflows. (Detailed metrics and public links will be added once published.)',
      problemStatement:
        'Teams adopting AI capabilities often struggle with disjointed prompt tools that lack product-grade structure, persistence, and clean UX.',
      proposedSolution:
        'Integrated AI-driven workflows directly inside a dedicated SaaS interface focused on usability and scalable full-stack architecture.',
      architectureSummary:
        'Modern full-stack SaaS architecture combining React + TypeScript UI workflows with backend API orchestration and LLM integration.',
      architectureLayers: [
        { stage: 'Frontend', items: ['React', 'TypeScript', 'Tailwind CSS'] },
        { stage: 'Backend / API', items: ['Node.js', 'API Orchestration'] },
        { stage: 'Auth & Integrations', items: ['Generative AI / LLM APIs'] },
      ],
      keyFeatures: [
        'AI-assisted user workflows integrated directly into the SaaS workspace.',
        'Clean, responsive product interface with structured state management.',
        'Modular backend designed for scalable AI API integrations.',
      ],
      myContribution: [
        'Designed and engineered the AI-powered SaaS product architecture and frontend experience.',
      ],
      technicalChallenges: [
        'Balancing responsive UI feedback with asynchronous AI generation latency.',
      ],
      implementationDetails: [
        'Case study documentation is ready for live links, screenshots, and production metrics upon release.',
      ],
      results: [
        'Core AI SaaS initiative showcasing applied LLM product engineering.',
      ],
      metrics: [
        { label: 'Category', value: 'AI SaaS' },
        { label: 'Focus', value: 'LLM UX' },
        { label: 'Status', value: 'In Portfolio' },
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'PostgreSQL', 'pgvector', 'Generative AI'],
      previewImage: '/projects/mivlo.jpg',
      previewAlt: 'Mivlo AI customer support and knowledge automation platform landing page with live RAG support chat preview',
      accentColor: '#a855f7',
      mockupVariant: 'mivlo',
    },
    {
      id: 'hyper-wheel',
      slug: 'hyper-wheel',
      title: 'Hyper Wheel',
      subtitle: 'Budget-to-Luxury Automotive Platform',
      category: 'Full-Stack',
      status: 'In Development',
      year: '2026',
      role: 'Full Stack Developer',
      summary:
        'Full-stack car buying and discovery platform spanning budget hatchbacks to flagship luxury vehicles with multi-segment filtering and JWT-secured shortlists.',
      description:
        'Hyper Wheel delivers a streamlined automotive discovery experience with multi-tier price filtering, detailed vehicle breakdowns, saved shortlists, and authenticated buyer workflows backed by Node.js, Express.js, and PostgreSQL.',
      problemStatement:
        'Car buyers comparing options across budget, mid-range, and luxury tiers often deal with cluttered portals lacking clean spec comparison.',
      proposedSolution:
        'Built a clean, filter-driven vehicle discovery platform covering budget to luxury segments with JWT authentication and PostgreSQL persistence.',
      architectureSummary:
        'React.js + TypeScript + Tailwind CSS frontend paired with Node.js, Express.js, JWT/bcrypt auth, and PostgreSQL.',
      architectureLayers: [
        { stage: 'Frontend', items: ['React.js', 'TypeScript', 'Tailwind CSS'] },
        { stage: 'Backend / API', items: ['Node.js', 'Express.js', 'REST APIs'] },
        { stage: 'Auth & Integrations', items: ['JWT', 'bcrypt'] },
        { stage: 'Database', items: ['PostgreSQL'] },
      ],
      keyFeatures: [
        'Multi-segment search & filtering across budget, body type, fuel, and luxury tiers.',
        'Side-by-side vehicle spec comparisons and saved shortlists.',
        'JWT authentication with bcrypt password hashing and protected routes.',
      ],
      myContribution: [
        'Implemented full-stack vehicle discovery, filtering, authentication, and PostgreSQL shortlist persistence.',
      ],
      technicalChallenges: [
        'Keeping multi-criteria vehicle filtering fast and intuitive across varied price brackets.',
      ],
      implementationDetails: [
        'Built RESTful filtering endpoints in Express.js backed by indexed PostgreSQL queries.',
      ],
      results: [
        'Streamlined cross-segment car comparison in a unified responsive interface.',
      ],
      metrics: [
        { label: 'Segments', value: 'Budget–Luxury' },
        { label: 'Security', value: 'JWT + bcrypt' },
        { label: 'Database', value: 'PostgreSQL' },
      ],
      tech: ['React', 'TypeScript', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL'],
      accentColor: '#f43f5e',
      mockupVariant: 'automotive',
    },
    {
      id: 'college-discover',
      slug: 'college-discover',
      title: 'College Discover',
      subtitle: 'Smart College Search & Comparison Platform',
      category: 'Systems & Platforms',
      status: 'In Development',
      year: 'Apr 2026',
      role: 'Full Stack Developer',
      summary:
        'Student admission assistant with smart multi-criteria search, 4-tab detail pages, side-by-side scoring ("Best Pick"), saved PostgreSQL shortlists, and JWT auth.',
      description:
        'College Discover helps prospective students search, evaluate, and compare colleges for admission using smart filtering, 4-tab detail pages, and an interactive Compare Dashboard.',
      problemStatement:
        'Students comparing colleges for admission struggle to weigh fees, placements, courses, and reviews side by side from scattered portals.',
      proposedSolution:
        'Built a mobile-first admission discovery tool featuring Smart Search & Filter, 4-tab college detail pages, and a scoring Compare Dashboard with a "Best Pick" badge.',
      architectureSummary:
        'React.js + Tailwind CSS mobile-first frontend with Node.js, Express.js, JWT + bcrypt authentication, and PostgreSQL storage.',
      architectureLayers: [
        { stage: 'Frontend', items: ['React.js', 'Tailwind CSS', '4-Tab Detail Views'] },
        { stage: 'Backend / API', items: ['Node.js', 'Express.js', 'Protected Routes'] },
        { stage: 'Auth & Integrations', items: ['JWT', 'bcrypt'] },
        { stage: 'Database', items: ['PostgreSQL'] },
      ],
      keyFeatures: [
        'Smart Search & Filter by college name, state, type, course, and max fees.',
        '4-tab College Detail Pages: Overview, Courses, Placements, and Reviews.',
        'Compare Dashboard with smart scoring, ↑/↓ indicators, and automatic "Best Pick" badge.',
        'JWT + bcrypt authentication, saved PostgreSQL shortlists, and User Profile with compare history.',
      ],
      myContribution: [
        'Built the end-to-end search, 4-tab detail views, scoring comparison logic, and JWT-protected PostgreSQL API.',
      ],
      technicalChallenges: [
        'Normalizing heterogeneous college metrics into clear ↑/↓ comparison indicators.',
      ],
      implementationDetails: [
        'Secured shortlist and user profile API routes using JWT middleware and bcrypt password hashing.',
      ],
      results: [
        'Delivered a practical, mobile-first admission comparison platform for students.',
      ],
      metrics: [
        { label: 'Compare UI', value: 'Best Pick ↑/↓' },
        { label: 'Security', value: 'JWT + bcrypt' },
        { label: 'Database', value: 'PostgreSQL' },
      ],
      tech: ['React', 'Tailwind CSS', 'Node.js', 'Express.js', 'PostgreSQL', 'JWT'],
      accentColor: '#0ea5e9',
      mockupVariant: 'comparison',
    },
  ] as Project[],

  services: [
    {
      id: 'full-stack-web',
      title: 'Full Stack Web Development',
      description:
        'End-to-end web applications engineered with React, Next.js, TypeScript, Node.js, Express.js, and relational PostgreSQL/MySQL databases.',
      deliverables: ['Responsive UI', 'REST APIs', 'Production Deployment'],
      accent: 'from-[#765BFF] to-indigo-400',
    },
    {
      id: 'saas-dev',
      title: 'SaaS Application Development',
      description:
        'Multi-tenant SaaS products featuring role-based access control (RBAC), subscription billing, feature entitlements, and usage limits.',
      deliverables: ['RBAC Workspaces', 'Razorpay / Stripe Billing', 'Admin Governance'],
      accent: 'from-[#24D6B1] to-emerald-500',
    },
    {
      id: 'ai-integration',
      title: 'AI Integration & GenAI Workflows',
      description:
        'Practical LLM integrations using Google Gemini API and prompt engineering for matching, analysis, recommendations, and smart assistants.',
      deliverables: ['Gemini API Integration', 'Prompt Engineering', 'Quota Controls'],
      accent: 'from-fuchsia-500 to-[#765BFF]',
    },
    {
      id: 'custom-dashboards',
      title: 'Custom Dashboard Development',
      description:
        'Data-rich Candidate, Recruiter, Admin, and Operational dashboards with fast filtering, comparison views, and clear information hierarchy.',
      deliverables: ['Multi-Role Views', 'Interactive Filters', 'Real-Time Updates'],
      accent: 'from-sky-400 to-indigo-500',
    },
    {
      id: 'api-development',
      title: 'API & Real-Time Development',
      description:
        'Type-safe REST APIs, OpenAPI/Orval contract pipelines, WebSocket live messaging, and Zego-powered video calling integrations.',
      deliverables: ['Express REST APIs', 'OpenAPI / Zod', 'WebSockets & Zego'],
      accent: 'from-amber-400 to-orange-500',
    },
    {
      id: 'database-architecture',
      title: 'Database Architecture & Migration',
      description:
        'Clean PostgreSQL/MySQL schema design with Drizzle ORM or Prisma, plus structured legacy data migration and integration.',
      deliverables: ['Schema Modeling', 'Drizzle ORM / Prisma', 'Data Migration'],
      accent: 'from-teal-400 to-cyan-500',
    },
    {
      id: 'ui-ux-implementation',
      title: 'UI/UX Implementation',
      description:
        'Pixel-accurate, mobile-first interfaces built with Tailwind CSS, Shadcn/ui, accessible keyboard navigation, and purposeful motion.',
      deliverables: ['Design Systems', 'WCAG Accessibility', 'Framer Motion'],
      accent: 'from-rose-400 to-pink-500',
    },
    {
      id: 'app-modernization',
      title: 'Existing Application Modernization',
      description:
        'Upgrading legacy frontends and backends for cleaner UI/UX, stronger TypeScript safety, SEO readiness, and Core Web Vitals performance.',
      deliverables: ['UI/UX Modernization', 'Performance & SEO', 'Automated Testing'],
      accent: 'from-indigo-400 to-cyan-400',
    },
  ] satisfies ServiceItem[],

  experience: [
    {
      id: 'exp-briptech',
      type: 'work',
      role: 'Full Stack Developer',
      organization: 'Briptech',
      period: 'Oct 2026 – Present',
      location: 'India',
      description:
        'Developing and maintaining full-stack SaaS functionality across authentication, administration, billing, AI-driven workflows, and production reliability.',
      achievements: [
        'Develop and maintain full-stack SaaS functionality using React.js, TypeScript, Node.js, Express.js, PostgreSQL, and REST APIs across authentication, administration, billing, and business workflows.',
        'Build AI-powered functionality with Google Gemini, including AI analysis, recommendations, prompt-driven workflows, and usage and entitlement controls.',
        'Implement secure role-based administrative workflows and contribute to testing, debugging, performance optimization, production deployment, and system reliability.',
      ],
      tech: [
        'React',
        'TypeScript',
        'Node.js',
        'Express.js',
        'PostgreSQL',
        'Google Gemini API',
        'RBAC',
      ],
    },
    {
      id: 'exp-techsnitch',
      type: 'work',
      role: 'Technical Intern (Paid)',
      organization: 'TechSnitch',
      period: 'Oct 2025 – Dec 2025',
      location: 'India',
      description:
        'Worked on ServiceNow backend development, enterprise workflow automation, and legacy database migration.',
      achievements: [
        'Worked with ServiceNow for backend development, platform configuration, workflow automation, and enterprise process implementation.',
        'Executed database migration and data integration from legacy systems to ServiceNow, supporting data accuracy, operational efficiency, and platform performance.',
      ],
      tech: ['ServiceNow', 'Workflow Automation', 'Database Migration', 'Data Integration'],
    },
    {
      id: 'edu-mca',
      type: 'education',
      role: 'Master of Computer Applications (MCA)',
      organization: 'GL Bajaj College of Technology and Management',
      period: '2024 – 2026',
      location: 'Greater Noida, Uttar Pradesh',
      description:
        'Postgraduate degree specializing in advanced software engineering, database systems, and full-stack application development.',
      achievements: [
        'Built production-oriented full-stack and Generative AI projects alongside postgraduate coursework.',
      ],
      tech: ['Software Engineering', 'DBMS', 'Algorithms', 'Web Systems'],
    },
    {
      id: 'edu-bca',
      type: 'education',
      role: 'Bachelor of Computer Applications (BCA)',
      organization: 'University of Allahabad',
      period: '2020 – 2023',
      location: 'Prayagraj, Uttar Pradesh',
      description:
        'Undergraduate foundation in computer science, programming languages, SQL databases, and networking fundamentals.',
      achievements: [
        'Established strong core foundations in Java, C++, SQL, and computer networks.',
      ],
      tech: ['Java', 'C++', 'SQL', 'Computer Networking'],
    },
  ] satisfies ExperienceItem[],

  certifications: [
    // Google (9)
    {
      title: 'Google Cloud Fundamentals: Core Infrastructure',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Course Completion',
      category: 'Cloud & DevOps',
      issued: 'Dec 2022',
      sortDate: '2022-12',
      credentialId: 'FUYCWFBAQUXJ',
      featured: true,
      skills: ['Cloud Infrastructure', 'GCP Fundamentals', 'Problem Solving'],
    },
    {
      title: 'Foundations of Cybersecurity',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Course Completion',
      category: 'Cybersecurity & Networking',
      issued: 'Aug 2023',
      sortDate: '2023-08',
      credentialId: '8KCTAU7XWJE9',
      skills: ['Security Fundamentals', 'Risk Assessment'],
    },
    {
      title: 'Google IT Support Specialization',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Specialization',
      category: 'Cloud & DevOps',
      issued: 'Dec 2022',
      sortDate: '2022-12',
      credentialId: 'UJ4KSDL7S2AV',
      featured: true,
      skills: ['Systems Administration', 'Networking', 'IT Security'],
    },
    {
      title: 'Crash Course on Python',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Course Completion',
      category: 'Programming',
      issued: 'Dec 2022',
      sortDate: '2022-12',
      credentialId: 'HRZS6UETM8QW',
      skills: ['Python', 'Scripting', 'Problem Solving'],
    },
    {
      title: 'IT Security: Defense against the digital dark arts',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Course Completion',
      category: 'Cybersecurity & Networking',
      issued: 'Dec 2022',
      sortDate: '2022-12',
      credentialId: 'RLSJ43YHXDJH',
      skills: ['Network Security', 'Encryption', 'Problem Solving'],
    },
    {
      title: 'System Administration and IT Infrastructure Services',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Course Completion',
      category: 'Cloud & DevOps',
      issued: 'Dec 2022',
      sortDate: '2022-12',
      credentialId: 'TWEW5ENWJGK3',
      skills: ['System Administration', 'Infrastructure', 'Problem Solving'],
    },
    {
      title: 'Operating Systems and You: Becoming a Power User',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Course Completion',
      category: 'Cloud & DevOps',
      issued: '2022',
      sortDate: '2022-11',
      skills: ['Operating Systems', 'CLI & Administration'],
    },
    {
      title: 'The Bits and Bytes of Computer Networking',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Course Completion',
      category: 'Cybersecurity & Networking',
      issued: 'Oct 2022',
      sortDate: '2022-10',
      credentialId: 'F9HCCERAQZ8E',
      skills: ['TCP/IP', 'DNS', 'Computer Networking'],
    },
    {
      title: 'Technical Support Fundamentals',
      issuer: 'Google',
      filterGroup: 'Google',
      credentialType: 'Course Completion',
      category: 'Professional Development',
      issued: 'Sep 2022',
      sortDate: '2022-09',
      credentialId: '8RJWTMRFSUPX',
      skills: ['Troubleshooting', 'IT Fundamentals'],
    },
    // IBM (7)
    {
      title: 'Data Analysis with Python',
      issuer: 'IBM',
      filterGroup: 'IBM',
      credentialType: 'Course Completion',
      category: 'Data & AI',
      issued: 'Nov 2023',
      sortDate: '2023-11',
      credentialId: 'SN-COURSE-V1:COGNITIVECLASS+DA0101EN+V1',
      featured: true,
      skills: ['Python', 'Data Analysis', 'Problem Solving'],
    },
    {
      title: 'IBM SkillsBuild Internship — Data Analytics || CSRBOX',
      issuer: 'IBM',
      filterGroup: 'IBM',
      credentialType: 'Training Program',
      category: 'Data & AI',
      issued: 'Nov 2023',
      sortDate: '2023-11',
      credentialId: 'PLAN-3C665A29A398',
      skills: ['Data Analytics', 'Problem Solving'],
    },
    {
      title: 'Data Visualization Internship',
      issuer: 'IBM',
      filterGroup: 'IBM',
      credentialType: 'Training Program',
      category: 'Data & AI',
      issued: 'Dec 2023',
      sortDate: '2023-12',
      credentialId: 'PLAN-D98EDBA385AF',
      skills: ['Data Visualization', 'Problem Solving'],
    },
    {
      title: 'CSRBOX : Placement Assistance Program',
      issuer: 'IBM',
      filterGroup: 'IBM',
      credentialType: 'Training Program',
      category: 'Professional Development',
      issued: 'Dec 2023',
      sortDate: '2023-12',
      credentialId: 'PLAN-DFB539AC00FA',
      skills: ['Career Readiness', 'Communication'],
    },
    {
      title: 'What is Data Science',
      issuer: 'IBM',
      filterGroup: 'IBM',
      credentialType: 'Course Completion',
      category: 'Data & AI',
      issued: 'Dec 2023',
      sortDate: '2023-12',
      credentialId: 'ILB-VQNVGKNRKDYX44W6',
      skills: ['Data Science Fundamentals'],
    },
    {
      title: 'Interpersonal Skills',
      issuer: 'IBM',
      filterGroup: 'IBM',
      credentialType: 'Course Completion',
      category: 'Professional Development',
      issued: 'Nov 2023',
      sortDate: '2023-11',
      credentialId: 'ILB-GYEQRZJQNMVJ32MB',
      skills: ['Collaboration', 'Interpersonal Skills'],
    },
    {
      title: 'Data Analysis | Khan Academy',
      issuer: 'IBM',
      filterGroup: 'IBM',
      credentialType: 'Course Completion',
      category: 'Data & AI',
      issued: 'Feb 2023',
      sortDate: '2023-02',
      credentialId: 'URL-12D0B88BBD10',
      skills: ['Data Analysis'],
    },
    // Cisco Networking Academy (5)
    {
      title: 'CyberSecurity Essentials',
      issuer: 'Cisco Networking Academy',
      filterGroup: 'Cisco',
      credentialType: 'Course Completion',
      category: 'Cybersecurity & Networking',
      issued: 'Aug 2025',
      sortDate: '2025-08',
      credentialId: '2f3a912a-bda2-4593-a742-468e73639230',
      featured: true,
      skills: ['Cybersecurity', 'Network Defense'],
    },
    {
      title: 'Introduction to Cybersecurity',
      issuer: 'Cisco Networking Academy',
      filterGroup: 'Cisco',
      credentialType: 'Course Completion',
      category: 'Cybersecurity & Networking',
      issued: 'Aug 2025',
      sortDate: '2025-08',
      credentialId: 'd217e46c-e2ff-4b37-8c47-d87872375160',
      skills: ['Cybersecurity Basics'],
    },
    {
      title: 'Networking Basics',
      issuer: 'Cisco Networking Academy',
      filterGroup: 'Cisco',
      credentialType: 'Course Completion',
      category: 'Cybersecurity & Networking',
      issued: 'Aug 2025',
      sortDate: '2025-08',
      skills: ['Computer Networking', 'Protocols'],
    },
    {
      title: 'Getting Started with Cisco Packet Tracer',
      issuer: 'Cisco Networking Academy',
      filterGroup: 'Cisco',
      credentialType: 'Practical Lab',
      category: 'Cybersecurity & Networking',
      issued: 'Aug 2025',
      sortDate: '2025-08',
      credentialId: 'f33cc41d-126d-4b24-9470-0a38bfd091f5',
      skills: ['Packet Tracer', 'Network Simulation'],
    },
    {
      title: 'Exploring Networking with Cisco Packet Tracer',
      issuer: 'Cisco Networking Academy',
      filterGroup: 'Cisco',
      credentialType: 'Practical Lab',
      category: 'Cybersecurity & Networking',
      issued: 'Jul 2025',
      sortDate: '2025-07',
      credentialId: '0bfe0c00-66b7-4171-9eba-e7291791b3e6',
      skills: ['Packet Tracer', 'Routing Basics'],
    },
    // University of Michigan (1)
    {
      title: 'Python Data Structures',
      issuer: 'University of Michigan',
      filterGroup: 'University of Michigan',
      credentialType: 'Course Completion',
      category: 'Programming',
      issued: 'Mar 2023',
      sortDate: '2023-03',
      credentialId: 'J66TJTEC23EX',
      featured: true,
      skills: ['Python', 'Data Structures', 'Problem Solving'],
    },
    // Udemy (1)
    {
      title: 'Selenium WebDriver with Java',
      issuer: 'Udemy',
      filterGroup: 'Udemy',
      credentialType: 'Course Completion',
      category: 'Software Testing & QA',
      sortDate: '2024-01',
      featured: true,
      skills: ['Selenium WebDriver', 'Java', 'Test Automation'],
    },
  ] satisfies CertificationItem[],
};
