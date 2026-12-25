import { AssessmentQuestion } from '../types/aiops';

export const ASSESSMENT_QUESTIONS: AssessmentQuestion[] = [
  // Section A: AIOps Fundamentals (4 questions)
  {
    id: 1,
    section: 'A',
    sectionTitle: 'AIOps Fundamentals',
    type: 'single',
    prompt: 'What does AIOps stand for in modern IT operations?',
    options: [
      { id: 'a', label: 'Automated Infrastructure Output Processes' },
      { id: 'b', label: 'Artificial Intelligence for IT Operations' },
      { id: 'c', label: 'Application Integration and Operations Suite' },
      { id: 'd', label: 'Advanced Internet Optimisation Protocols' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'AIOps stands for Artificial Intelligence for IT Operations — applying analytics, machine learning, and automation to operational telemetry.',
    moduleRef: 'fundamentals',
  },
  {
    id: 2,
    section: 'A',
    sectionTitle: 'AIOps Fundamentals',
    type: 'truefalse',
    prompt: 'AIOps is intended to completely replace human engineers so organisations no longer need IT operations governance.',
    options: [
      { id: 't', label: 'True' },
      { id: 'f', label: 'False' },
    ],
    correctOptionIds: ['f'],
    explanation:
      'False. AI recommendations are probabilistic and require human verification, clear permissions, architecture judgement, and governance for production systems.',
    moduleRef: 'fundamentals',
  },
  {
    id: 3,
    section: 'A',
    sectionTitle: 'AIOps Fundamentals',
    type: 'single',
    prompt: 'Which statement best describes the relationship between DevOps and AIOps?',
    options: [
      { id: 'a', label: 'AIOps replaces DevOps pipelines and version control completely.' },
      { id: 'b', label: 'DevOps focuses on software delivery collaboration, while AIOps enhances operational visibility and intelligent incident response.' },
      { id: 'c', label: 'DevOps only applies to schools, while AIOps only applies to banks.' },
      { id: 'd', label: 'They are identical names for the same database tool.' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'DevOps establishes collaborative delivery practices, CI/CD, and telemetry habits; AIOps builds intelligence on top of those signals to detect, diagnose, and resolve operational issues faster.',
    moduleRef: 'fundamentals',
  },
  {
    id: 4,
    section: 'A',
    sectionTitle: 'AIOps Fundamentals',
    type: 'scenario',
    context: 'School Analogy',
    prompt:
      'Every classroom sends 40 paper notes per hour to the office about tiny issues, causing the principal to miss an urgent note about a lab power outage. Which IT challenge does this mirror?',
    options: [
      { id: 'a', label: 'Alert fatigue caused by uncorrelated noise' },
      { id: 'b', label: 'Database indexing' },
      { id: 'c', label: 'Serverless container packaging' },
      { id: 'd', label: 'Version control branching' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Flooding operators with low-priority or duplicate alerts buries critical incidents — the classic problem known as alert fatigue.',
    moduleRef: 'fundamentals',
  },

  // Section B: Observe, Engage and Act (4 questions)
  {
    id: 5,
    section: 'B',
    sectionTitle: 'Observe, Engage and Act',
    type: 'single',
    prompt: 'In the Observe stage, which type of telemetry records the step-by-step journey of a single user request across multiple microservices?',
    options: [
      { id: 'a', label: 'Metrics' },
      { id: 'b', label: 'Traces' },
      { id: 'c', label: 'Runbooks' },
      { id: 'd', label: 'SLAs' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Distributed traces follow a request across services and show how much time was spent inside each hop.',
    moduleRef: 'how-it-works',
  },
  {
    id: 6,
    section: 'B',
    sectionTitle: 'Observe, Engage and Act',
    type: 'multiple',
    prompt: 'Which activities belong primarily in the ENGAGE stage of AIOps? (Select all that apply.)',
    options: [
      { id: 'a', label: 'Correlating related alerts into one incident' },
      { id: 'b', label: 'Detecting unusual anomalies against historical baselines' },
      { id: 'c', label: 'Deleting production servers automatically without approval' },
      { id: 'd', label: 'Investigating probable root causes' },
    ],
    correctOptionIds: ['a', 'b', 'd'],
    explanation:
      'Engage focuses on analysing data, correlating events, spotting anomalies, and investigating root causes. Blindly deleting servers is unsafe and not part of Engage.',
    moduleRef: 'how-it-works',
  },
  {
    id: 7,
    section: 'B',
    sectionTitle: 'Observe, Engage and Act',
    type: 'truefalse',
    prompt: 'Once an automated or manual action runs during the Act stage, the AIOps cycle stops permanently and requires no verification.',
    options: [
      { id: 't', label: 'True' },
      { id: 'f', label: 'False' },
    ],
    correctOptionIds: ['f'],
    explanation:
      'False. Results must feed back into Observe so teams verify that latency, errors, and user health actually recovered.',
    moduleRef: 'how-it-works',
  },
  {
    id: 8,
    section: 'B',
    sectionTitle: 'Observe, Engage and Act',
    type: 'single',
    prompt: 'Which analogy best represents a "metric" in school management?',
    options: [
      { id: 'a', label: 'A handwritten note describing a broken window' },
      { id: 'b', label: 'Measuring hallway queue length every five minutes as a number' },
      { id: 'c', label: 'Rewriting the entire school timetable' },
      { id: 'd', label: 'Opening a second check-in desk during morning rush' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Metrics are numerical measurements collected at regular intervals over time (such as queue count, CPU %, or response latency).',
    moduleRef: 'how-it-works',
  },

  // Section C: AIOps Maturity Levels (3 questions)
  {
    id: 9,
    section: 'C',
    sectionTitle: 'AIOps Maturity Levels',
    type: 'single',
    prompt: 'What is the correct progression of the five AIOps maturity levels?',
    options: [
      { id: 'a', label: 'Automated → Prescriptive → Analytical → Integrated → Reactive' },
      { id: 'b', label: 'Reactive → Integrated → Analytical → Prescriptive → Automated' },
      { id: 'c', label: 'Reactive → Analytical → Automated → Integrated → Prescriptive' },
      { id: 'd', label: 'Integrated → Reactive → Prescriptive → Analytical → Automated' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Organisations typically advance from Reactive (after-the-fact), to Integrated (shared data), Analytical (anomaly/pattern detection), Prescriptive (guided recommendations), and Automated (governed self-healing).',
    moduleRef: 'maturity',
  },
  {
    id: 10,
    section: 'C',
    sectionTitle: 'AIOps Maturity Levels',
    type: 'scenario',
    context: 'Maturity Evaluation',
    prompt:
      'An IT team has centralised logs and metrics into shared dashboards, but engineers still inspect every alert manually without anomaly detection. Which maturity level does this describe?',
    options: [
      { id: 'a', label: 'Level 1: Reactive' },
      { id: 'b', label: 'Level 2: Integrated' },
      { id: 'c', label: 'Level 4: Prescriptive' },
      { id: 'd', label: 'Level 5: Automated' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Connecting data sources into shared visibility defines Level 2 (Integrated). Moving to Level 3 (Analytical) adds dynamic baselines and correlation.',
    moduleRef: 'maturity',
  },
  {
    id: 11,
    section: 'C',
    sectionTitle: 'AIOps Maturity Levels',
    type: 'single',
    prompt: 'What distinguishes Level 4 (Prescriptive) from Level 5 (Automated)?',
    options: [
      { id: 'a', label: 'Prescriptive recommends actions for human approval; Automated executes safe, tested low-risk workflows automatically with guardrails.' },
      { id: 'b', label: 'Prescriptive uses no telemetry data.' },
      { id: 'c', label: 'Automated removes all audit logs and permissions.' },
      { id: 'd', label: 'There is no difference between them.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Prescriptive surfaces ranked recommendations with human sign-off, whereas Automated executes rigorously tested, low-risk playbooks under strict governance.',
    moduleRef: 'maturity',
  },

  // Section D: Types, Benefits and Use Cases (4 questions)
  {
    id: 12,
    section: 'D',
    sectionTitle: 'Types, Benefits and Use Cases',
    type: 'single',
    prompt: 'An AI engine built exclusively into a database platform to spot slow SQL queries is an example of:',
    options: [
      { id: 'a', label: 'Domain-centric AIOps' },
      { id: 'b', label: 'Domain-agnostic AIOps' },
      { id: 'c', label: 'Manual ticketing' },
      { id: 'd', label: 'Static firewall filtering' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Domain-centric AIOps focuses deeply on a single technology domain such as databases, networking, or application performance.',
    moduleRef: 'types',
  },
  {
    id: 13,
    section: 'D',
    sectionTitle: 'Types, Benefits and Use Cases',
    type: 'single',
    prompt: 'What is the main advantage of domain-agnostic AIOps over domain-centric tools?',
    options: [
      { id: 'a', label: 'It correlates signals across multiple layers, clouds, and vendors for end-to-end visibility.' },
      { id: 'b', label: 'It requires no data normalisation or setup.' },
      { id: 'c', label: 'It only monitors one brand of network switch.' },
      { id: 'd', label: 'It disables all alerts permanently.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Domain-agnostic platforms connect telemetry across separate silos (cloud, app, network, ITSM), helping uncover cross-layer root causes.',
    moduleRef: 'types',
  },
  {
    id: 14,
    section: 'D',
    sectionTitle: 'Types, Benefits and Use Cases',
    type: 'multiple',
    prompt: 'Which of the following are practical benefits or use cases of AIOps? (Select all that apply.)',
    options: [
      { id: 'a', label: 'Alert prioritisation based on user impact' },
      { id: 'b', label: 'Trend analysis for seasonal capacity planning' },
      { id: 'c', label: 'Resource optimisation to reduce wasted cloud spend' },
      { id: 'd', label: 'Guaranteeing zero software bugs are ever written' },
    ],
    correctOptionIds: ['a', 'b', 'c'],
    explanation:
      'AIOps supports prioritisation, trend analysis, and optimisation, but it cannot guarantee zero bugs in newly written software.',
    moduleRef: 'benefits',
  },
  {
    id: 15,
    section: 'D',
    sectionTitle: 'Types, Benefits and Use Cases',
    type: 'scenario',
    context: 'Capacity Planning',
    prompt:
      'Analysing three semesters of exam login logs to pre-scale web servers an hour before finals week is an example of which AIOps use case?',
    options: [
      { id: 'a', label: 'Trend analysis and proactive resource planning' },
      { id: 'b', label: 'Reactive manual rebooting' },
      { id: 'c', label: 'Password encryption' },
      { id: 'd', label: 'Hardware disposal' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Using historical load cycles to prepare capacity ahead of predictable spikes is trend analysis supporting proactive reliability.',
    moduleRef: 'benefits',
  },

  // Section E: Implementation (3 questions)
  {
    id: 16,
    section: 'E',
    sectionTitle: 'Implementation',
    type: 'single',
    prompt: 'What should be the FIRST stage when planning an AIOps implementation?',
    options: [
      { id: 'a', label: 'Automate production database restarts immediately' },
      { id: 'b', label: 'Align AIOps initiatives with clear, measurable business goals' },
      { id: 'c', label: 'Turn off existing monitoring tools' },
      { id: 'd', label: 'Replace every engineer with chatbots' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Starting with measurable business and reliability goals ensures tool selection, data collection, and success metrics stay focused on real outcomes.',
    moduleRef: 'implementation',
  },
  {
    id: 17,
    section: 'E',
    sectionTitle: 'Implementation',
    type: 'truefalse',
    prompt: 'Layering machine learning on top of thousands of unreviewed, duplicate legacy alerts usually solves data quality problems automatically.',
    options: [
      { id: 't', label: 'True' },
      { id: 'f', label: 'False' },
    ],
    correctOptionIds: ['f'],
    explanation:
      'False. Poor input quality produces noisy or misleading insights. Reducing alert noise, enriching metadata, and verifying data quality are essential foundations.',
    moduleRef: 'implementation',
  },
  {
    id: 18,
    section: 'E',
    sectionTitle: 'Implementation',
    type: 'single',
    prompt: 'Why is using open APIs and standard SDKs (such as OpenTelemetry) recommended in Stage 7 of implementation?',
    options: [
      { id: 'a', label: 'It locks the organisation permanently into one vendor.' },
      { id: 'b', label: 'It improves interoperability and makes evolving tools or clouds much easier.' },
      { id: 'c', label: 'It removes the need for cybersecurity controls.' },
      { id: 'd', label: 'It guarantees free unlimited cloud storage.' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'Open standards and documented APIs prevent brittle integrations and reduce vendor lock-in as environments evolve.',
    moduleRef: 'implementation',
  },

  // Section F: Gemini Cloud Assist (3 questions)
  {
    id: 19,
    section: 'F',
    sectionTitle: 'Gemini Cloud Assist',
    type: 'single',
    prompt: 'What does MTTR stand for in IT operations?',
    options: [
      { id: 'a', label: 'Maximum Total Traffic Rate' },
      { id: 'b', label: 'Mean Time to Resolution' },
      { id: 'c', label: 'Managed Telemetry Transfer Rule' },
      { id: 'd', label: 'Minimum Threshold Tracking Report' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'MTTR stands for Mean Time to Resolution — the average time required to diagnose, resolve, and verify recovery of an incident.',
    moduleRef: 'gemini-assist',
  },
  {
    id: 20,
    section: 'F',
    sectionTitle: 'Gemini Cloud Assist',
    type: 'truefalse',
    prompt: 'Recommendations generated by an AI operations assistant like Gemini Cloud Assist are guaranteed to be correct and should be applied directly to production without review.',
    options: [
      { id: 't', label: 'True' },
      { id: 'f', label: 'False' },
    ],
    correctOptionIds: ['f'],
    explanation:
      'False. AI suggestions help accelerate investigation, but human engineers must verify evidence, respect IAM permissions, and approve production changes.',
    moduleRef: 'gemini-assist',
  },
  {
    id: 21,
    section: 'F',
    sectionTitle: 'Gemini Cloud Assist',
    type: 'multiple',
    prompt: 'How can an AI-assisted collaborator like Gemini Cloud Assist help during an outage? (Select all that apply.)',
    options: [
      { id: 'a', label: 'Summarise error logs in plain language' },
      { id: 'b', label: 'Suggest candidate investigation questions and diagnostic checks' },
      { id: 'c', label: 'Help draft incident timelines for human review' },
      { id: 'd', label: 'Bypass organisational IAM permissions automatically' },
    ],
    correctOptionIds: ['a', 'b', 'c'],
    explanation:
      'AI-assisted operations speed up log analysis, investigation steps, and documentation while strictly respecting permissions and human oversight.',
    moduleRef: 'gemini-assist',
  },

  // Section G: Google Cloud Architecture (4 questions)
  {
    id: 22,
    section: 'G',
    sectionTitle: 'Google Cloud Architecture',
    type: 'single',
    prompt: 'Which statement accurately describes BigQuery in a Google Cloud AIOps architecture?',
    options: [
      { id: 'a', label: 'BigQuery is a generative AI chatbot replacing engineers.' },
      { id: 'b', label: 'BigQuery is a serverless data warehouse for large-scale SQL analytics and historical analysis.' },
      { id: 'c', label: 'BigQuery is a browser plug-in for editing CSS styles.' },
      { id: 'd', label: 'BigQuery is required for every single website on the internet.' },
    ],
    correctOptionIds: ['b'],
    explanation:
      'BigQuery is an analytics data warehouse, not an AI model. It excels at historical SQL analysis and is optional depending on an organisation’s scale and needs.',
    moduleRef: 'cloud-architecture',
  },
  {
    id: 23,
    section: 'G',
    sectionTitle: 'Google Cloud Architecture',
    type: 'single',
    prompt: 'Which Google Cloud service is specifically designed to orchestrate multi-step sequences of API calls and cloud services, including retries and approval steps?',
    options: [
      { id: 'a', label: 'Cloud Trace' },
      { id: 'b', label: 'Cloud Logging' },
      { id: 'c', label: 'Workflows' },
      { id: 'd', label: 'HTML5 Canvas' },
    ],
    correctOptionIds: ['c'],
    explanation:
      'Workflows orchestrates ordered multi-step automation sequences across services and APIs with error handling and conditional approvals.',
    moduleRef: 'cloud-architecture',
  },
  {
    id: 24,
    section: 'G',
    sectionTitle: 'Google Cloud Architecture',
    type: 'single',
    prompt: 'How do Cloud Run and Cloud Run functions differ conceptually?',
    options: [
      { id: 'a', label: 'Cloud Run runs containerised applications and APIs; Cloud Run functions focus on compact event-triggered functions.' },
      { id: 'b', label: 'Cloud Run only stores logs; Cloud Run functions store metrics.' },
      { id: 'c', label: 'Cloud Run functions can only be used for training Gemini models.' },
      { id: 'd', label: 'They are completely unrelated to serverless computing.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Cloud Run serves full containerised web apps and services, whereas Cloud Run functions (formerly Cloud Functions) react concisely to events like alerts or messages.',
    moduleRef: 'cloud-architecture',
  },
  {
    id: 25,
    section: 'G',
    sectionTitle: 'Google Cloud Architecture',
    type: 'truefalse',
    prompt: 'In Google Cloud, custom machine-learning models and Gemini generative AI models are completely identical technologies.',
    options: [
      { id: 't', label: 'True' },
      { id: 'f', label: 'False' },
    ],
    correctOptionIds: ['f'],
    explanation:
      'False. Gemini models provide broad generative and natural-language reasoning capabilities, whereas custom ML models are trained for specific predictive or statistical tasks on an organisation’s data.',
    moduleRef: 'cloud-architecture',
  },

  // Section H: Incident Response (3 questions)
  {
    id: 26,
    section: 'H',
    sectionTitle: 'Incident Response',
    type: 'scenario',
    context: 'Exam Portal Incident',
    prompt:
      'During a live exam, CPU jumps to 90%, p95 latency spikes to 4.8s, and logs show database connection pool saturation (50/50 used). What is the safest first action?',
    options: [
      { id: 'a', label: 'Verify traces, error logs, and database health while notifying the responsible engineer.' },
      { id: 'b', label: 'Immediately wipe and rebuild the database.' },
      { id: 'c', label: 'Ignore the alerts until the exam finishes.' },
      { id: 'd', label: 'Triple the number of web servers without checking if the database can handle the extra connections.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Gathering evidence across logs, traces, and database health before acting avoids making the bottleneck worse (e.g., adding web servers that overload an already saturated DB pool).',
    moduleRef: 'simulation',
  },
  {
    id: 27,
    section: 'H',
    sectionTitle: 'Incident Response',
    type: 'single',
    prompt: 'Why should sensitive production remediation steps require permissions, testing, and appropriate approval?',
    options: [
      { id: 'a', label: 'To prevent unintended outages, data loss, or security risks from hasty or faulty changes.' },
      { id: 'b', label: 'To deliberately slow down every minor ticket forever.' },
      { id: 'c', label: 'Because monitoring cannot measure response time.' },
      { id: 'd', label: 'So no audit log is ever kept.' },
    ],
    correctOptionIds: ['a'],
    explanation:
      'Change governance, least-privilege IAM, testing, and approvals protect users and data while keeping clear accountability.',
    moduleRef: 'simulation',
  },
  {
    id: 28,
    section: 'H',
    sectionTitle: 'Incident Response',
    type: 'multiple',
    prompt: 'Which indicators help verify that an examination portal truly recovered after an approved remediation? (Select all that apply.)',
    options: [
      { id: 'a', label: 'Response time (p95 latency) returns toward healthy baseline' },
      { id: 'b', label: 'HTTP 5xx error rate drops near zero' },
      { id: 'c', label: 'Database connection waiting queue clears steadily' },
      { id: 'd', label: 'Closing the monitoring dashboard without checking metrics' },
    ],
    correctOptionIds: ['a', 'b', 'c'],
    explanation:
      'Evidence-based verification checks latency, error rate, and bottleneck saturation metrics rather than assuming a fix succeeded.',
    moduleRef: 'simulation',
  },
];

export const ASSESSMENT_SECTIONS = [
  { id: 'A', title: 'AIOps Fundamentals' },
  { id: 'B', title: 'Observe, Engage and Act' },
  { id: 'C', title: 'AIOps Maturity Levels' },
  { id: 'D', title: 'Types, Benefits and Use Cases' },
  { id: 'E', title: 'Implementation' },
  { id: 'F', title: 'Gemini Cloud Assist' },
  { id: 'G', title: 'Google Cloud Architecture' },
  { id: 'H', title: 'Incident Response' },
];

export function evaluateAnswer(question: AssessmentQuestion, selectedIds: string[]): boolean {
  if (selectedIds.length !== question.correctOptionIds.length) {
    return false;
  }
  const expected = new Set(question.correctOptionIds);
  return selectedIds.every((id) => expected.has(id));
}

export function getPerformanceCategory(percentage: number): {
  label: string;
  guidance: string;
} {
  if (percentage >= 90) {
    return {
      label: 'Distinction',
      guidance: 'Outstanding command of AIOps concepts, Google Cloud reference services, and safe incident response.',
    };
  }
  if (percentage >= 75) {
    return {
      label: 'Proficient',
      guidance: 'Strong understanding across modules. Review the few missed explanations below to lock in full mastery.',
    };
  }
  if (percentage >= 55) {
    return {
      label: 'Developing',
      guidance: 'Solid foundation. Revisit the highlighted modules and retake the assessment to strengthen your confidence.',
    };
  }
  return {
    label: 'Foundational',
    guidance: 'Good first pass. Walk through the interactive modules and simulation at your own pace, then try again.',
  };
}
