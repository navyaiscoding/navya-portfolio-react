export interface Profile {
  name: string
  title: string
  location: string
  availability: string
  email: string
  phone: string
  linkedin: string
  linkedinUrl: string
  summary: string
  bio: string[]
}

export interface SkillGroup {
  category: string
  items: string[]
}

export interface ProjectEntry {
  name: string
  description: string
  stack: string[]
  liveUrl?: string
  repoUrl?: string
  // Banner shown at the top of the card (hidden if it fails to load)
  imageUrl?: string
  imageAlt?: string
  /** Put the banner on the right of the card (wide screens) instead of the left */
  bannerRight?: boolean
  // Small logo shown beside the project name (e.g. the platform it was built on)
  logoUrl?: string
  logoAlt?: string
  /** Logo already spells the project name: show it wide, in place of the text title */
  logoWordmark?: boolean
}

export interface CertificationEntry {
  name: string
  issuer: string
  issued: string
  credentialUrl?: string
  // Logo shown in the card's badge; falls back to a generic ribbon if omitted or it fails to load.
  iconUrl?: string
}

export interface ExperienceRole {
  role: string
  period: string
  // Short key facts shown as chips above the description
  highlights: string[]
}

// One employer. Several roles at the same company (e.g. a promotion) live in
// `roles`, newest first, and render as a mini timeline under that company's step.
export interface ExperienceEntry {
  company: string
  roles: ExperienceRole[]
}

export const roles: string[] = [
  'React Developer',
  'Angular Developer',
  'TypeScript Engineer',
  'Frontend Architect',
  'Web Developer',
  'Mobile Developer',
]

export const profile: Profile = {
  name: 'Navya Anumula',
  title: 'Full Stack Developer — React, Angular, TypeScript & Node.js',
  location: 'Stockholm, Sweden',
  availability: 'Full EU Work Authorization · Available Immediately',
  email: 'navyaanumula@gmail.com',
  phone: '+46 72 774 4915',
  linkedin: 'https://www.linkedin.com/in/navya-anumula-frontend-engineer/',
  linkedinUrl: 'https://www.linkedin.com/in/navya-anumula-frontend-engineer/',
  summary:
    'Full Stack Developer with 7 years of experience building production web and mobile applications in React, Angular, TypeScript, and React Native across banking, financial services, healthcare, and e-commerce. Skilled in frontend architecture, performance and SEO optimization, and REST API integration, with a track record of defining frontend development standards, mentoring engineers, and leading Agile delivery from sprint planning through retrospectives.',
  bio: [
    "Give me a codebase I've never seen, a language I haven't touched, or a problem nobody's solved yet, and my first move is never to ask for a ramp-up plan. It's to always start reading, start testing, and start building.", 
      "For close to 7 years, that instinct is what's mattered more than any single tool: picking up whatever a project actually needed, usually within days, and shipping something real rather than waiting to be fully comfortable first. I have set frontend architecture on complex platforms, led teams to take business problems from idea to release with full ownership, mentored junior engineers through code review, and treat Gen AI- assisted development as a daily part of the workflow rather than a novelty.",
    "Coding keeps me busy, but outside the world of programming I like to keep myself occupied with reading, cooking and spending ample time in the nature.",
  ],
}

export const skills: SkillGroup[] = [
  {
    category: 'Frontend',
    items: ['React', 'Angular', 'Next.js', 'TypeScript', 'JavaScript (ES6+)', 'React Native', 'HTML5', 'CSS3', 'SCSS', 'Tailwind CSS', 'Storybook'],
  },
  {
    category: 'State Management & Architecture',
    items: ['Redux', 'Redux Saga', 'RxJs', 'React Context', 'Custom Hooks', 'Server-Side Rendering (SSR)'],
  },
  {
    category: 'Testing & Quality',
    items: ['Jest', 'React Testing Library', 'Postman'],
  },
  {
    category: 'DevOps & Tooling',
    items: ['Git', 'GitHub','Jenkins', 'Webpack', 'Vite', 'Figma'],
  },
  {
    category: 'Backend & APIs',
    items: ['Node.js', 'Java', 'Spring Boot', '.NET', 'GraphQL', 'PostgreSQL'],
  },
  {
    category: 'AI-Assisted Development',
    items: ['GitHub Copilot', 'Cursor', 'Claude', 'Codex', 'Lovable'],
  },
]

export const coreCompetencies: string[] = [
  'Fullstack Development & Architecture',
  'API Design & Integration',
  '0 -> 1 Product Building',
  'GenAI & Agentic Development',
  'Figma & Designer Collaboration',
  'Technical Leadership & Mentoring',
  'Stakeholder Engagement & Release Management',
  'Accessibility (WCAG) & UX Quality',
]

const LOVABLE_LOGO = 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/lovable-color.svg'

export const projects: ProjectEntry[] = [
  {
    name: 'Neatly',
    description: 'A warm, calm job-search tracker that turns job-search chaos into momentum: a kanban board for applications, tailored resumes and cover letters, fit checks and follow-up reminders. Each user\'s data is private through Supabase row-level security, resumes are parsed in the browser from PDF and Word files, and optional AI drafts tailored pitches. It began as an idea for the SheBuilds Learning Edition, and I kept building it as my own personal project.',
    stack: [
      'Lovable SheBuilds Learning Edition',
      'React',
      'TypeScript',
      'TanStack Start',
      'Tailwind CSS',
      'shadcn/ui',
      'Supabase',
      'Drizzle',
      'Three.js',
      'Vitest',
      'Vercel',
    ],
    liveUrl: 'https://useneatly.vercel.app/',
    logoUrl: '/neatly-logo.png',
    logoAlt: 'Neatly',
    logoWordmark: true,
    imageUrl: '/neatly-banner.jpg',
    imageAlt: 'Neatly landing page: "Turn job-search chaos into momentum" above a kanban board of applications with a fit-check score and resume card',
  },
  {
    name: 'ReRitam',
    description: 'A gentle wellness companion for building daily rhythm — set your own reminders, track habits, and get a weekly AI insight. Built and shipped in under 72 hours for Lovable SheBuilds Season 04, where around 800 of roughly 3,300 applicants were accepted, and shaped by a survey of women.',
    stack: ['Lovable SheBuilds S04', 'Built with Lovable'],
    liveUrl: 'https://reritam-wellness.lovable.app/',
    logoUrl: LOVABLE_LOGO,
    logoAlt: 'Built with Lovable',
    // The app's own social-preview image. Save a copy under public/ and point
    // this at it (e.g. '/reritam-banner.png') so it can't disappear if the app is republished.
    imageUrl: 'https://pub-bb2e103a32db4e198524a2e9ed8f35b4.r2.dev/lovp_2245pvtf119tzty9xrvhvcdgcf/85567a47eaef91732de582069d4dd5c7_1792278487472.png',
    imageAlt: 'ReRitam landing page: "Find your rhythm again" beside a soft lilac butterfly',
  },
]

export const certifications: CertificationEntry[] = [
  {
    name: 'Claude Code in action',
    issuer: 'Claude Academy · Anthropic',
    issued: 'October 2026',
    credentialUrl: 'https://academy.claude.com/verify/db1b7cbd8fce8c4422f6b13aa7f0a132',
    iconUrl: 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/claude-color.svg',
  },
  {
    name: 'Vibe Coding with Lovable: From Idea to Prototype in Under an Hour',
    issuer: 'LinkedIn Learning',
    issued: 'October 2026',
    credentialUrl: 'https://www.linkedin.com/learning/certificates/3635ee69388cde195c04fe55948750efe99f987be923aa697eee5c0fa1f64c12',
    iconUrl: 'https://cdn.jsdelivr.net/npm/@lobehub/icons-static-svg@latest/icons/lovable-color.svg',
  },
]

export const experience: ExperienceEntry[] = [
  {
    company: 'Deloitte',
    roles: [
      {
        role: 'Software Engineer',
        period: '11/2024 – 02/2026',
        highlights: [
          'GenAI',
          'BFF architecture',
          'Next.js and React e-commerce platform',
          'TypeScript API layer',
          'Java and Spring Boot',
          'API orchestration',
          'MCP servers',
          'LangGraph multi-agent flows',
          'Order tracking, returns and exchanges',
          'Claude Code CI/CD workflow',
          'CLAUDE.md and REVIEW.md governance',
          'Automated AI code reviews',
        ],
      },
    ],
  },
  {
    company: 'Infosys',
    roles: [
      {
        role: 'Senior Frontend Developer',
        period: '07/2023 – 11/2024',
        highlights: [
          'Team Lead of 4-5 developers',
          'Idea-to-release ownership',
          'Migration to React and TypeScript',
          'Service Request Platform',
          'Role-based SSO approval workflows',
          'Java and Spring Boot',
          '.NET/C# REST APIs',
          'API contracts and documentation',
          'GitHub Actions CI/CD',
          'Jest test coverage',
          'Peer code reviews',
        ],
      },
      {
        role: 'Senior Systems Engineer',
        period: '05/2022 – 06/2023',
        highlights: [
          'Production delivery',
          'Two FinTech apps in React and TypeScript',
          'Account Opening Portal',
          'Stock Locate Portal',
          'Java and Spring Boot',
          '.NET/C# REST APIs',
          'JWT and OAuth authentication',
          'Relational database queries',
          'Pagination and response contracts',
          'Jest tests',
        ],
      },
    ],
  },
  {
    company: 'Wipro',
    roles: [
      {
        role: 'Project Engineer',
        period: '06/2019 – 04/2022',
        highlights: [
          '3 consecutive releases',
          'VISA Click to Pay',
          'Payment API integrations',
          'Faster, seamless checkout',
          'UAE mobile banking app',
          'React Native wallet feature',
          'Loans, beneficiaries and registration flows',
          'SAST, DAST and Nexus scans',
          'Production defect fixes',
        ],
      },
    ],
  },
]
