import { NavItem, NavRouteId } from '../types/aiops';

export const BRAND_INFO = {
  appName: 'AIOps Learning Lab',
  tagline: 'From Observe to Engage to Act',
  heroSubtitle:
    'Understand Intelligent IT Operations from Fundamentals to Google Cloud Architecture.',
  brand: 'TM Bhinder',
  creator: 'Tariq Mehmood',
  copyright: '© TM Bhinder | AI & Interactive Learning Resources.',
  disclaimer:
    'This learning resource is independently developed for educational purposes. It is not an official Google Cloud product or certification course. Google Cloud and Gemini are trademarks of Google LLC.',
  githubUrl: 'https://github.com/tariqfnz1-a11y',
  repoUrl: 'https://github.com/tariqfnz1-a11y/AIOps-Learning-Lab',
  linkedinUrl: 'https://www.linkedin.com/in/tariq-mehmood-71a00458/',
};

export const NAV_ITEMS: NavItem[] = [
  {
    id: 'home',
    label: 'Home',
    shortLabel: 'Home',
    summary: 'Overview, learning progress dashboard, and course pathway.',
    group: 'overview',
  },
  {
    id: 'fundamentals',
    label: 'AIOps Fundamentals',
    shortLabel: 'Fundamentals',
    moduleNumber: 1,
    summary: 'Core definitions, why organisations need AIOps, and how it compares with traditional IT and DevOps.',
    estimatedMinutes: 8,
    group: 'core',
  },
  {
    id: 'how-it-works',
    label: 'How AIOps Works',
    shortLabel: 'How It Works',
    moduleNumber: 2,
    summary: 'Interactive exploration of the Observe, Engage, and Act lifecycle with real IT and school analogies.',
    estimatedMinutes: 7,
    group: 'core',
  },
  {
    id: 'maturity',
    label: 'Maturity Levels',
    shortLabel: 'Maturity Levels',
    moduleNumber: 3,
    summary: 'Interactive five-stage staircase from Reactive operations through Automated self-healing.',
    estimatedMinutes: 8,
    group: 'core',
  },
  {
    id: 'types',
    label: 'Types of AIOps',
    shortLabel: 'Types of AIOps',
    moduleNumber: 4,
    summary: 'Domain-centric versus domain-agnostic approaches with comparison table and sorting activity.',
    estimatedMinutes: 6,
    group: 'core',
  },
  {
    id: 'benefits',
    label: 'Benefits and Use Cases',
    shortLabel: 'Benefits',
    moduleNumber: 5,
    summary: 'Twelve practical business and technical outcomes with expandable real-world IT cards.',
    estimatedMinutes: 9,
    group: 'core',
  },
  {
    id: 'implementation',
    label: 'Implementation',
    shortLabel: 'Implementation',
    moduleNumber: 6,
    summary: 'Seven-stage adoption roadmap highlighting practical examples, common pitfalls, and good practices.',
    estimatedMinutes: 10,
    group: 'cloud',
  },
  {
    id: 'gemini-assist',
    label: 'Gemini Cloud Assist',
    shortLabel: 'Gemini Assist',
    moduleNumber: 7,
    summary: 'AI-assisted cloud operations, MTTR reduction, human oversight, and a simulated troubleshooting workbench.',
    estimatedMinutes: 9,
    group: 'cloud',
  },
  {
    id: 'cloud-architecture',
    label: 'Google Cloud Architecture',
    shortLabel: 'Cloud Architecture',
    moduleNumber: 8,
    summary: 'Interactive three-layer Google Cloud reference architecture explorer and guided diagnostic task.',
    estimatedMinutes: 12,
    group: 'cloud',
  },
  {
    id: 'simulation',
    label: 'AIOps Simulation',
    shortLabel: 'Simulation',
    moduleNumber: 9,
    summary: 'Five-stage incident response simulation for a slow online examination portal.',
    estimatedMinutes: 10,
    group: 'practice',
  },
  {
    id: 'assessment',
    label: 'Assessment',
    shortLabel: 'Assessment',
    moduleNumber: 10,
    summary: 'Comprehensive 28-question knowledge assessment with explanations and score breakdown.',
    estimatedMinutes: 15,
    group: 'practice',
  },
  {
    id: 'references',
    label: 'References',
    shortLabel: 'References',
    summary: 'Official Google Cloud documentation links, disclaimers, and educational source notes.',
    group: 'resources',
  },
];

export const LEARNING_MODULES = NAV_ITEMS.filter(
  (item): item is NavItem & { moduleNumber: number } => typeof item.moduleNumber === 'number'
);

export const MODULE_IDS: NavRouteId[] = LEARNING_MODULES.map((m) => m.id);

export const LEARNING_OBJECTIVES = [
  'Define AIOps clearly and explain how it differs from traditional IT monitoring and DevOps practices.',
  'Walk through the Observe, Engage, and Act lifecycle using real IT telemetry and plain-language analogies.',
  'Evaluate an organisation’s operational maturity across five stages from Reactive to Automated.',
  'Distinguish domain-centric from domain-agnostic AIOps tools and identify practical business use cases.',
  'Outline a realistic seven-stage AIOps adoption plan focused on data quality, noise reduction, and open APIs.',
  'Explain how Gemini Cloud Assist helps shorten MTTR while keeping humans in control of production approvals.',
  'Map Google Cloud services into a reference architecture covering Logging, Monitoring, Trace, BigQuery, AI/ML, Cloud Run, Cloud Run functions, and Workflows.',
  'Practice evidence-based incident response through an interactive examination portal simulation and knowledge assessment.',
];

export const OFFICIAL_REFERENCES = [
  {
    category: 'Observability Layer (Observe)',
    items: [
      {
        title: 'Cloud Logging Documentation',
        url: 'https://cloud.google.com/logging/docs',
        description:
          'Store, search, analyse, monitor, and alert on logging data and events from Google Cloud and external sources.',
      },
      {
        title: 'Cloud Monitoring Documentation',
        url: 'https://cloud.google.com/monitoring/docs',
        description:
          'Track metrics, uptime checks, dashboards, Service Level Objectives (SLOs), and alerting policies.',
      },
      {
        title: 'Cloud Trace Documentation',
        url: 'https://cloud.google.com/trace/docs',
        description:
          'Collect latency data and inspect distributed request traces across microservices to pinpoint bottlenecks.',
      },
      {
        title: 'Google Cloud Observability Overview',
        url: 'https://cloud.google.com/products/observability',
        description:
          'Integrated overview of how logs, metrics, traces, and profiling work together in Google Cloud.',
      },
    ],
  },
  {
    category: 'Analytics and AI Assistance (Engage)',
    items: [
      {
        title: 'BigQuery Documentation',
        url: 'https://cloud.google.com/bigquery/docs',
        description:
          'Fully managed serverless enterprise data warehouse supporting large-scale SQL analytics and historical pattern analysis.',
      },
      {
        title: 'Gemini Cloud Assist Documentation',
        url: 'https://cloud.google.com/gemini/docs/cloud-assist/overview',
        description:
          'AI-powered collaborator that assists cloud teams with design, troubleshooting, optimisation, and incident investigations.',
      },
      {
        title: 'Vertex AI Documentation',
        url: 'https://cloud.google.com/vertex-ai/docs',
        description:
          'Unified platform for training custom machine-learning models and integrating Gemini generative AI capabilities.',
      },
      {
        title: 'Generative AI on Google Cloud',
        url: 'https://cloud.google.com/ai/generative-ai',
        description:
          'Guidance on applying foundation models responsibly alongside analytics and traditional machine learning.',
      },
    ],
  },
  {
    category: 'Execution and Orchestration (Act)',
    items: [
      {
        title: 'Cloud Run Documentation',
        url: 'https://cloud.google.com/run/docs',
        description:
          'Fully managed serverless platform for running containerised web applications, APIs, and services with automatic scaling.',
      },
      {
        title: 'Cloud Run functions Documentation',
        url: 'https://cloud.google.com/functions/docs',
        description:
          'Event-driven serverless functions (previously known as Cloud Functions) that respond to logs, Pub/Sub messages, or HTTP requests.',
      },
      {
        title: 'Google Cloud Workflows Documentation',
        url: 'https://cloud.google.com/workflows/docs',
        description:
          'Orchestrate multi-step sequences of Google Cloud services and HTTP APIs with retries, error handling, and approvals.',
      },
    ],
  },
  {
    category: 'Architecture and Operational Excellence',
    items: [
      {
        title: 'Google Cloud Architecture Center',
        url: 'https://cloud.google.com/architecture',
        description:
          'Reference architectures, design patterns, and best-practice guidance for reliable cloud systems.',
      },
      {
        title: 'Site Reliability Engineering (SRE) Resources',
        url: 'https://sre.google/',
        description:
          'Foundational practices for error budgets, incident management, postmortems, and reducing operational toil.',
      },
    ],
  },
];

export function getNavItem(id: NavRouteId): NavItem {
  return NAV_ITEMS.find((item) => item.id === id) ?? NAV_ITEMS[0];
}
