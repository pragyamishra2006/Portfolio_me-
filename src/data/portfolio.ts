/**
 * Centralized Portfolio Data for Pragya Mishra
 *
 * Edit this file to update personal links, contact email, resume PDF path,
 * project repositories, live demos, certifications, and coding stats.
 */

export interface SocialLinks {
  github: string;
  linkedin: string; // Add your LinkedIn profile URL (e.g., "https://www.linkedin.com/in/your-handle")
  leetcode: string;
  email: string; // Replace with your active email address
}

export interface SiteConfig {
  name: string;
  brandLabel: string;
  roleLine: string;
  heroHeadingLead: string;
  heroHeadingAccent: string;
  heroSubtitle: string;
  availability: string;
  portraitUrl: string;
  portraitAlt: string;
  resumeUrl: string;
  resumeFileName: string;
  contactFormEndpoint: string; // Leave "" for validated mailto + copy fallback
  socials: SocialLinks;
  education: {
    degree: string;
    institution: string;
    institutionShort: string;
    duration: string;
    currentStanding: string;
    graduationYear: string;
  };
}

export interface SkillGroup {
  id: string;
  label: string;
  description: string;
  icon: 'code' | 'cpu' | 'brain' | 'layers' | 'cloud';
  skills: string[];
}

export interface ProjectCaseStudy {
  id: string;
  number: string;
  name: string;
  subtitle: string;
  category: string;
  summary: string;
  problemStatement: string;
  solution: string;
  workflowSteps: Array<{
    step: string;
    title: string;
    detail: string;
  }>;
  keyFeatures: string[];
  techStack: string[];
  imageUrl: string;
  imageAlt: string;
  githubUrl: string; // Keep empty until repository URL is ready
  liveDemoUrl: string; // Keep empty until deployed URL is ready
}

export interface AchievementEntry {
  id: string;
  title: string;
  category: string;
  description: string;
  highlight?: string;
  icon: 'award' | 'briefcase' | 'trophy' | 'sparkles' | 'code';
}

export interface CertificationEntry {
  id: string;
  title: string;
  issuer: string;
  description: string;
  credentialUrl: string;
  accentMark: string;
  isPlaceholder?: boolean;
}

export interface BeyondItem {
  id: string;
  title: string;
  description: string;
  icon: 'compass' | 'terminal' | 'sparkles' | 'layers' | 'users';
}

export const SITE_CONFIG: SiteConfig = {
  name: 'Pragya Mishra',
  brandLabel: 'Pragya Mishra',
  roleLine: 'Computer Science Undergraduate | Developer | AI Enthusiast',
  heroHeadingLead: 'Turning Complex Problems Into',
  heroHeadingAccent: 'Intelligent Solutions.',
  heroSubtitle:
    "I'm Pragya, a Computer Science undergraduate who loves building software, exploring AI and solving challenging problems. From multi-agent systems to competitive programming, I enjoy turning ideas into working solutions.",
  availability: 'Open to Software & AI Internships',
  portraitUrl: '/assets/aistudio/portfolio_0386db6f.png',
  portraitAlt: 'Portrait of Pragya Mishra, B.Tech CSE student at PSIT',
  resumeUrl: '/Pragya_Mishra_Resume.pdf',
  resumeFileName: 'Pragya_Mishra_Resume.pdf',
  contactFormEndpoint: '',
  socials: {
    github: 'https://github.com/pragyamishra2006/',
    linkedin: '',
    leetcode: 'https://leetcode.com/u/pragyamishra08/',
    email: 'pragya.mishra@example.com',
  },
  education: {
    degree: 'B.Tech Computer Science and Engineering',
    institution: 'Pranveer Singh Institute of Technology (PSIT)',
    institutionShort: 'PSIT',
    duration: '2024–2028',
    currentStanding: 'Currently 3rd Year · 5th Semester',
    graduationYear: '2028',
  },
};

export const HERO_CODE_SNIPPET = [
  'class ReasoningAgent:',
  '    def investigate(self, signal):',
  '        context = self.gather_logs(signal)',
  '        hypotheses = self.rank_causes(context)',
  '        return self.propose_fix(hypotheses[0])',
];

export const ABOUT_STORY = {
  heading: 'Curiosity brought me here. Building keeps me going.',
  paragraphs: [
    'My journey into Computer Science started with curiosity about how everyday software thinks, scales, and solves stubborn problems. Today, as a B.Tech CSE (2024–2028) undergraduate in my 3rd year, 5th semester at Pranveer Singh Institute of Technology (PSIT), I channel that curiosity into disciplined algorithmic practice and practical AI engineering.',
    'What excites me most sits at the intersection of core software engineering and Agentic AI—designing systems that go beyond simple prompts to reason over logs, observe cloud resources, and collaborate across specialized agents.',
    'I believe strong engineering is equal parts analytical rigor and thoughtful teamwork. Whether debugging a tricky graph problem, collaborating during a hackathon sprint, or representing peers as a campus ambassador, I focus on clarity, ownership, and continuous growth.',
  ],
  journeySteps: [
    {
      index: '01',
      title: 'Core Foundations',
      description: 'Building strong intuition in C++, Python, DSA, OOP, DBMS, OS, and Computer Networks.',
    },
    {
      index: '02',
      title: 'Competitive Consistency',
      description: 'Sharpening algorithmic speed through 1000+ problems, a 500+ day LeetCode streak, and weekly contests.',
    },
    {
      index: '03',
      title: 'Agentic AI Exploration',
      description: 'Architecting multi-agent systems across cloud cost monitoring, root cause analysis, and SRE workflows.',
    },
    {
      index: '04',
      title: 'Leadership & Collaboration',
      description: 'Growing through hackathons, campus ambassador initiatives, and hands-on technical teamwork.',
    },
  ],
};

export const SKILL_GROUPS: SkillGroup[] = [
  {
    id: 'programming',
    label: 'Programming',
    description: 'Core languages for algorithms, backend logic, automation, and structured data querying.',
    icon: 'code',
    skills: ['Python', 'C++', 'JavaScript', 'SQL'],
  },
  {
    id: 'cs-core',
    label: 'Computer Science',
    description: 'Foundational systems and algorithmic theory behind dependable, scalable software.',
    icon: 'cpu',
    skills: ['DSA', 'OOP', 'DBMS', 'Operating Systems', 'Computer Networks'],
  },
  {
    id: 'ai-ml',
    label: 'AI / ML',
    description: 'From foundational neural architectures to collaborative multi-agent reasoning systems.',
    icon: 'brain',
    skills: [
      'Machine Learning',
      'Deep Learning',
      'Neural Networks',
      'RNN',
      'Generative AI',
      'Agentic AI',
      'Multi-Agent Systems',
    ],
  },
  {
    id: 'development',
    label: 'Development',
    description: 'Modern web interfaces, connected APIs, and disciplined version control.',
    icon: 'layers',
    skills: ['React', 'HTML', 'CSS', 'REST APIs', 'Git', 'GitHub'],
  },
  {
    id: 'cloud',
    label: 'Cloud',
    description: 'Cloud-native concepts supporting scalable infrastructure and intelligent cost workflows.',
    icon: 'cloud',
    skills: ['AWS', 'Cloud Computing'],
  },
];

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: 'finagent',
    number: '01',
    name: 'FinAgent',
    subtitle: 'AI-Powered Cloud Cost Monitoring Agent Using Agentic AI',
    category: 'Agentic AI · Cloud Efficiency',
    summary:
      'An intelligent system designed to monitor cloud expenditure, detect anomalies, identify underutilized resources and recommend cost optimization strategies.',
    problemStatement:
      'Cloud bills grow rapidly across distributed services. Engineering teams frequently discover unexpected spend spikes, idle compute, or inefficient provisioning only after budgets are already impacted.',
    solution:
      'FinAgent introduces an agentic AI workflow that observes cloud expenditure signals, isolates spending anomalies, identifies underutilized resources, and produces clear, actionable cost optimization recommendations.',
    workflowSteps: [
      {
        step: '01',
        title: 'Monitor Expenditure',
        detail: 'Continuously reviews cloud usage and service-level cost signals.',
      },
      {
        step: '02',
        title: 'Detect Anomalies',
        detail: 'Flags unexpected spending drift and underutilized resource patterns.',
      },
      {
        step: '03',
        title: 'Recommend Action',
        detail: 'Synthesizes prioritized cost optimization strategies for engineers.',
      },
    ],
    keyFeatures: [
      'Intelligent cloud expenditure monitoring across services',
      'Automated anomaly detection for unexpected spend spikes',
      'Identification of idle or underutilized cloud resources',
      'Clear, practical optimization recommendations backed by usage context',
    ],
    techStack: ['Python', 'Agentic AI', 'Generative AI', 'AWS', 'REST APIs'],
    imageUrl: '/src/assets/images/finagent_warm_editorial_1797700178037.jpg',
    imageAlt: 'Sculptural warm ceramic and terracotta illustration representing FinAgent cloud cost balance',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'rootlens',
    number: '02',
    name: 'RootLens',
    subtitle: 'Multi-Agent AI System for Automated Root Cause Analysis',
    category: 'Multi-Agent Systems · Incident Diagnosis',
    summary:
      'A multi-agent system designed to investigate system failures, analyze logs, identify potential root causes and assist in incident diagnosis.',
    problemStatement:
      'When distributed services fail, engineers lose valuable recovery time manually sifting through fragmented logs and error traces to pinpoint what actually triggered the outage.',
    solution:
      'RootLens coordinates specialized AI agents that inspect failure signals, analyze operational logs, cross-check likely hypotheses, and present structured root-cause findings to accelerate diagnosis.',
    workflowSteps: [
      {
        step: '01',
        title: 'Ingest Signals',
        detail: 'Collects failure events and operational log context for investigation.',
      },
      {
        step: '02',
        title: 'Multi-Agent Analysis',
        detail: 'Specialized agents divide log inspection and hypothesis testing.',
      },
      {
        step: '03',
        title: 'Diagnose Root Cause',
        detail: 'Surfaces concise root-cause explanations supporting engineer triage.',
      },
    ],
    keyFeatures: [
      'Coordinated multi-agent architecture for structured diagnosis',
      'Automated log exploration and failure-pattern correlation',
      'Evidence-oriented identification of potential root causes',
      'Concise diagnostic summaries tailored for rapid incident review',
    ],
    techStack: ['Python', 'Multi-Agent Systems', 'Generative AI', 'REST APIs', 'Git'],
    imageUrl: '/src/assets/images/rootlens_warm_editorial_1797700180096.jpg',
    imageAlt: 'Sculptural glass prism and copper arcs illustration representing RootLens multi-agent diagnosis',
    githubUrl: '',
    liveDemoUrl: '',
  },
  {
    id: 'autonomous-sre-agent',
    number: '03',
    name: 'Autonomous SRE Agent',
    subtitle: 'AI-Powered Autonomous Site Reliability Engineering System',
    category: 'Agentic AI · Site Reliability',
    summary:
      'A system designed to monitor infrastructure, investigate incidents and support automated reliability workflows.',
    problemStatement:
      'Keeping modern infrastructure healthy demands constant vigilance over operational signals and repetitive incident workflows that quickly overload manual engineering response.',
    solution:
      'The Autonomous SRE Agent monitors infrastructure health, investigates emerging operational incidents, and supports structured, automated reliability workflows while keeping engineers informed.',
    workflowSteps: [
      {
        step: '01',
        title: 'Observe Health',
        detail: 'Tracks infrastructure status and emerging operational anomalies.',
      },
      {
        step: '02',
        title: 'Investigate Incidents',
        detail: 'Correlates operational issues into structured incident context.',
      },
      {
        step: '03',
        title: 'Support Workflows',
        detail: 'Assists automated reliability workflows with transparent findings.',
      },
    ],
    keyFeatures: [
      'Infrastructure health observation and early issue awareness',
      'Guided incident investigation reducing repetitive triage effort',
      'Support for structured automated reliability workflows',
      'Human-readable operational reasoning built for engineering trust',
    ],
    techStack: ['Python', 'Agentic AI', 'Machine Learning', 'AWS', 'REST APIs'],
    imageUrl: '/src/assets/images/sre_agent_warm_editorial_1797700181609.jpg',
    imageAlt: 'Balanced porcelain and terracotta mesh illustration representing Autonomous SRE Agent reliability',
    githubUrl: '',
    liveDemoUrl: '',
  },
];

export const CODING_STATS = [
  {
    id: 'problems',
    target: 1000,
    suffix: '+',
    label: 'Coding Problems Solved',
    detail: 'Across DSA, graphs, DP, and core patterns',
  },
  {
    id: 'streak',
    target: 500,
    suffix: '+',
    label: 'Day LeetCode Streak',
    detail: 'Daily consistency and sustained practice',
  },
  {
    id: 'rank',
    target: 499,
    prefix: '#',
    suffix: '',
    label: 'Weekly Contest Global Rank',
    detail: 'Peak rank on LeetCode Weekly Contest',
  },
];

export const ACHIEVEMENTS: AchievementEntry[] = [
  {
    id: 'hcltech-ambassador',
    title: 'HCLTech Campus Ambassador',
    category: 'Leadership',
    description: 'Selected as HCLTech Campus Ambassador.',
    icon: 'award',
  },
  {
    id: 'cummins-internship',
    title: 'Cummins Internship Selection',
    category: 'Selection',
    description: 'Selected in the Cummins Internship Program.',
    icon: 'briefcase',
  },
  {
    id: 'flipkart-grid',
    title: 'Flipkart GRID Semi-Finalist',
    category: 'National Competition',
    description: 'Advanced to the Semi-Finals of Flipkart GRID.',
    icon: 'trophy',
  },
  {
    id: 'tcs-tech-day',
    title: 'TCS Tech Day AI Hackathon Selection',
    category: 'Hackathon',
    description: 'Selected for the TCS Tech Day AI Hackathon.',
    icon: 'sparkles',
  },
  {
    id: 'hackathons-competitions',
    title: 'Technical Hackathons & Competitions',
    category: 'Participation',
    description: 'Active participation across competitive programming contests and technical hackathons.',
    icon: 'code',
  },
];

export const CERTIFICATIONS: CertificationEntry[] = [
  {
    id: 'ibm-genai',
    title: 'Getting Started with Generative AI',
    issuer: 'IBM SkillsBuild',
    description: 'Foundational exploration of Generative AI principles, responsible use, and practical applications.',
    credentialUrl: '',
    accentMark: 'IBM',
  },
  {
    id: 'hcltech-ai-future',
    title: 'AI Skills for the Future Masterclass',
    issuer: 'HCLTech',
    description: 'Focused masterclass on modern artificial intelligence skills and emerging AI workflows.',
    credentialUrl: '',
    accentMark: 'HCL',
  },
  {
    id: 'custom-cert',
    title: 'Additional Certification',
    issuer: 'Configurable Slot',
    description: 'Editable placeholder ready to showcase your next verified cloud, AI, or engineering credential.',
    credentialUrl: '',
    accentMark: '+',
    isPlaceholder: true,
  },
];

export const BEYOND_CODE: BeyondItem[] = [
  {
    id: 'learning',
    title: 'Learning new technologies',
    description: 'Exploring new frameworks, architectures, and tools with genuine curiosity and hands-on experiments.',
    icon: 'compass',
  },
  {
    id: 'cp',
    title: 'Competitive programming',
    description: 'Treating algorithms like a craft—sharpening speed, pattern recognition, and calm thinking under pressure.',
    icon: 'terminal',
  },
  {
    id: 'ai-apps',
    title: 'Building AI-powered applications',
    description: 'Turning intelligent models and multi-agent ideas into practical systems that solve tangible problems.',
    icon: 'sparkles',
  },
  {
    id: 'emerging',
    title: 'Exploring emerging technologies',
    description: 'Following how Agentic AI, cloud-native tooling, and modern developer workflows reshape software.',
    icon: 'layers',
  },
  {
    id: 'leading',
    title: 'Collaborating and leading projects',
    description: 'Bringing teams together across hackathons and campus initiatives with clear communication and ownership.',
    icon: 'users',
  },
];

export const NAV_LINKS = [
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'skills', label: 'Skills' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' },
] as const;
