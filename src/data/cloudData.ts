import { CloudServiceNode } from '../types/aiops';

export const GEMINI_CAPABILITIES = [
  {
    id: 'accelerated-troubleshooting',
    title: 'Accelerated Troubleshooting',
    description:
      'Summarises complex error logs, correlates signals across cloud resources, and points engineers toward likely starting points faster.',
  },
  {
    id: 'proactive-optimisation',
    title: 'Proactive Optimisation',
    description:
      'Highlights opportunities to improve reliability, right-size resources, or tighten configurations before problems affect users.',
  },
  {
    id: 'simplified-operations',
    title: 'Simplified Operations',
    description:
      'Helps teams interpret cloud dashboards, query syntax, and unfamiliar error codes without switching constantly between reference pages.',
  },
  {
    id: 'natural-language',
    title: 'Natural-Language Interaction',
    description:
      'Lets operators ask plain-English questions such as "Which errors increased after the 09:00 rollout?" instead of crafting complex filter strings from scratch.',
  },
  {
    id: 'log-error-analysis',
    title: 'Log and Error Analysis',
    description:
      'Explains structured error payloads, stack traces, and status code clusters in clear language that junior and senior engineers can verify.',
  },
  {
    id: 'recommendations',
    title: 'Recommendations and Next Steps',
    description:
      'Suggests candidate diagnostic queries, configuration checks, and possible corrective actions grounded in observed context.',
  },
  {
    id: 'human-oversight',
    title: 'Human Oversight and Permissions',
    description:
      'Respects existing IAM permissions and requires engineers to verify evidence before applying any high-impact production change.',
  },
];

export const TRADITIONAL_VS_AI_ASSISTED = [
  {
    stage: 'Log Exploration',
    traditional: 'Manually writing filter queries across hundreds of log entries under time pressure.',
    aiAssisted: 'Asking plain-language questions to surface relevant error clusters, then verifying the raw logs.',
  },
  {
    stage: 'Hypothesis Generation',
    traditional: 'Relying primarily on personal experience or paging a specialist engineer to guess causes.',
    aiAssisted: 'Reviewing a structured list of plausible hypotheses tied to error messages and metrics.',
  },
  {
    stage: 'New Team Member Onboarding',
    traditional: 'Steep learning curve reading unfamiliar cloud services and troubleshooting manuals.',
    aiAssisted: 'Plain-language explanations accelerate understanding while senior staff review decisions.',
  },
  {
    stage: 'Documentation & Handover',
    traditional: 'Writing incident summaries from scratch after a tiring outage.',
    aiAssisted: 'Drafting structured timelines and investigation notes for an engineer to review and correct.',
  },
  {
    stage: 'Decision Accountability',
    traditional: 'Human engineers own investigation checks and change approvals.',
    aiAssisted: 'Human engineers still own verification, permissions, risk checks, and final change approvals.',
  },
];

export interface WorkbenchItem {
  title: string;
  likelihood?: string;
  detail: string;
}

export interface WorkbenchTab {
  id: string;
  label: string;
  heading: string;
  intro?: string;
  monoLines?: string[];
  note?: string;
  items?: WorkbenchItem[];
}

export const TROUBLESHOOTING_WORKBENCH: {
  scenarioTitle: string;
  scenarioContext: string;
  tabs: WorkbenchTab[];
} = {
  scenarioTitle: 'Online Examination Portal Becomes Slow',
  scenarioContext:
    'At 09:14 UTC during a scheduled online examination, students report pages taking 4–6 seconds to load and intermittent HTTP 504 timeout errors during submission.',
  tabs: [
    {
      id: 'errors',
      label: 'Error Information',
      heading: 'Simulated Sample Error Signals (Educational Example)',
      intro: 'Review what an operator would inspect inside logs and metrics first:',
      monoLines: [
        '09:14:03Z WARN  exam-api       response_time_p95=4820ms  baseline=310ms',
        '09:14:09Z ERROR exam-api       POST /api/submit  status=504  upstream_timeout=3000ms',
        '09:14:12Z WARN  exam-db-pool   active_connections=50/50  waiting_requests=128',
        '09:14:18Z INFO  exam-frontend  cpu_utilization=88%  instance_count=3 (max_configured=6)',
      ],
      note: 'Notice that front-end CPU is elevated AND database connection pool slots are completely exhausted — two clues worth testing before changing anything.',
    },
    {
      id: 'causes',
      label: 'Potential Causes',
      heading: 'Candidate Hypotheses to Investigate',
      items: [
        {
          title: 'Concurrent Exam Traffic Surge',
          likelihood: 'High',
          detail: 'More students clicked "Start Exam" simultaneously than the three warm instances normally serve.',
        },
        {
          title: 'Database Connection Pool Exhaustion',
          likelihood: 'High',
          detail: 'Waiting queue reached 128 requests because all 50 active database connections were occupied.',
        },
        {
          title: 'Network Interruption',
          likelihood: 'Low',
          detail: 'Traffic is still reaching the API and timing out upstream rather than dropping completely at the edge.',
        },
        {
          title: 'Recent Code Regression',
          likelihood: 'Medium',
          detail: 'Always check whether any deployment or config change occurred shortly before the exam window.',
        },
      ],
    },
    {
      id: 'questions',
      label: 'Questions to Ask AI',
      heading: 'Example Natural-Language Prompts for an AI Operations Assistant',
      items: [
        {
          title: 'Summarise error patterns',
          detail: '"Which HTTP status codes and API endpoints increased most sharply on exam-api between 09:05 and 09:20 UTC?"',
        },
        {
          title: 'Explain the database warning',
          detail: '"What could cause active_connections=50/50 with 128 waiting requests on exam-db-pool, and what metrics should I check next?"',
        },
        {
          title: 'Compare against recent changes',
          detail: '"Were any deployments or scaling policy updates applied to exam-api in the last 24 hours?"',
        },
        {
          title: 'Draft a safe checklist',
          detail: '"Suggest low-risk, read-only diagnostic checks I should verify before recommending a scaling or configuration change."',
        },
      ],
    },
    {
      id: 'steps',
      label: 'Investigation Steps',
      heading: 'Structured Verification Sequence',
      items: [
        {
          title: '1. Confirm scope and timeline',
          detail: 'Check whether only submissions or all pages are slow, and pinpoint the exact minute latency rose.',
        },
        {
          title: '2. Inspect distributed traces',
          detail: 'Open a slow POST /api/submit trace to verify how much time is spent in app code versus waiting for the database.',
        },
        {
          title: '3. Check database health',
          detail: 'Verify query execution duration, CPU, locks, and connection pool saturation before blindly adding more web servers.',
        },
        {
          title: '4. Cross-check scaling limits',
          detail: 'Review whether autoscaling rules kicked in and whether adding web instances would accidentally overload the database.',
        },
      ],
    },
    {
      id: 'actions',
      label: 'Corrective Actions',
      heading: 'Candidate Responses (Requires Verification & Approval)',
      items: [
        {
          title: 'Notify the database and on-call leads',
          detail: 'Share the correlated error summary and trace timings so specialists confirm database headroom immediately.',
        },
        {
          title: 'Optimise or relieve the DB bottleneck safely',
          detail: 'Inspect slow queries or read replicas and approve safe configuration adjustments only after confirming database capacity.',
        },
        {
          title: 'Scale web instances thoughtfully',
          detail: 'Increase compute capacity carefully once the database pool can handle additional connections without worsening lock contention.',
        },
        {
          title: 'Verify recovery metrics and document',
          detail: 'Watch p95 latency, error rate, and queue depth until stable; record findings for the post-exam review.',
        },
      ],
    },
  ],
};

export const CLOUD_SERVICE_NODES: CloudServiceNode[] = [
  {
    id: 'cloud-logging',
    name: 'Cloud Logging',
    layer: 'observe',
    subtitle: 'Records logs and event entries',
    definition:
      'A fully managed service for storing, searching, analysing, monitoring, and alerting on log data and events from Google Cloud applications and external sources.',
    aiopsRole:
      'Provides the detailed textual and structured evidence explaining what happened inside services when anomalies appear.',
    relationships: ['Cloud Monitoring', 'BigQuery', 'Cloud Run functions', 'Gemini and AI/ML'],
    practicalExample:
      'Records every HTTP 504 timeout, database pool warning, and exception stack trace emitted by the examination portal.',
    schoolAnalogy:
      'The detailed incident register where teachers write down the exact time and description of each event.',
    officialUrl: 'https://cloud.google.com/logging/docs',
    officialLabel: 'Cloud Logging Docs',
  },
  {
    id: 'cloud-monitoring',
    name: 'Cloud Monitoring',
    layer: 'observe',
    subtitle: 'Tracks metrics, SLOs, and alerts',
    definition:
      'Collects numerical time-series metrics (CPU, memory, latency, error rates), runs uptime checks, displays dashboards, and evaluates alerting policies.',
    aiopsRole:
      'Continuously watches system health indicators, triggers alerts when behaviour degrades, and verifies recovery after remediation.',
    relationships: ['Cloud Logging', 'Cloud Trace', 'Cloud Run functions', 'Workflows'],
    practicalExample:
      'Detects p95 response time rising from 310 ms to 4,820 ms during an exam and confirms when it drops back below 500 ms.',
    schoolAnalogy:
      'Wall clocks, queue counters, and hallway thermometers showing numeric conditions across the school at a glance.',
    officialUrl: 'https://cloud.google.com/monitoring/docs',
    officialLabel: 'Cloud Monitoring Docs',
  },
  {
    id: 'cloud-trace',
    name: 'Cloud Trace',
    layer: 'observe',
    subtitle: 'Distributed request tracing',
    definition:
      'Collects latency data from applications and displays how individual requests travel step by step across distributed microservices.',
    aiopsRole:
      'Pinpoints which specific service hop, API call, or database query accounts for most of a slow user request.',
    relationships: ['Cloud Monitoring', 'Cloud Logging', 'Gemini and AI/ML'],
    practicalExample:
      'Shows that out of a 4.8-second exam submission, 4.1 seconds were spent waiting for a single database query inside the submission API.',
    schoolAnalogy:
      'Following a single student’s timed journey from the entrance gate through registration to the exam desk to find which desk causes the queue.',
    officialUrl: 'https://cloud.google.com/trace/docs',
    officialLabel: 'Cloud Trace Docs',
  },
  {
    id: 'bigquery',
    name: 'BigQuery',
    layer: 'engage',
    subtitle: 'Large-scale analytics data warehouse',
    definition:
      'A fully managed, serverless enterprise data warehouse built for storing massive datasets and running fast SQL analytics over historical records.',
    aiopsRole:
      'Enables long-term historical trend analysis, capacity planning, and cross-service correlation by exporting logs and metrics for SQL querying.',
    relationships: ['Cloud Logging', 'Gemini and AI/ML'],
    practicalExample:
      'Compares this semester’s exam-morning traffic and error rates against the previous six semesters using SQL queries.',
    schoolAnalogy:
      'The central school archive room where staff compare multi-year attendance, timetable, and exam reports to spot recurring patterns.',
    officialUrl: 'https://cloud.google.com/bigquery/docs',
    officialLabel: 'BigQuery Docs',
    importantClarification:
      'BigQuery is an analytics data warehouse, NOT an AI model. Not every AIOps setup needs BigQuery, though it is valuable for high-volume historical analysis.',
  },
  {
    id: 'gemini-ai-ml',
    name: 'Gemini & AI/ML',
    layer: 'engage',
    subtitle: 'AI assistance & ML capabilities',
    definition:
      'Combines Gemini generative AI models (for natural-language explanation, summarisation, and assisted investigation) with custom or platform machine-learning capabilities (such as Vertex AI anomaly detection and forecasting).',
    aiopsRole:
      'Helps teams interpret high-volume signals, detect subtle anomalies, summarise logs, and draft candidate remediation plans for human review.',
    relationships: ['Cloud Logging', 'Cloud Trace', 'BigQuery', 'Workflows'],
    practicalExample:
      'A custom ML model flags unusual traffic deviation before peak load, while Gemini Cloud Assist summarises related error logs for the on-call engineer.',
    schoolAnalogy:
      'A trained analyst who spots unusual patterns across past records plus a helpful research assistant who explains complex reports in plain English.',
    officialUrl: 'https://cloud.google.com/vertex-ai/docs',
    officialLabel: 'Vertex AI & Gemini Docs',
    importantClarification:
      'Gemini (generative AI) and custom ML models (statistical/predictive models trained on specific telemetry) are distinct capabilities. Organisations do not always require custom models.',
  },
  {
    id: 'cloud-run-functions',
    name: 'Cloud Run functions',
    layer: 'act',
    subtitle: 'Event-triggered serverless functions',
    definition:
      'Lightweight, event-driven serverless functions (previously named Cloud Functions) that execute targeted code snippets in response to events such as alerts, log entries, or HTTP requests.',
    aiopsRole:
      'Reacts immediately to specific operational triggers to enrich alerts, send structured notifications, or launch an approved workflow.',
    relationships: ['Cloud Monitoring', 'Cloud Logging', 'Workflows'],
    practicalExample:
      'Triggered when a high-latency alert fires, gathers the latest five minutes of summary metrics, posts context to the incident channel, and starts an escalation workflow.',
    schoolAnalogy:
      'An automatic doorbell relay that rings the office and prints the visitor timestamp the moment someone presses the front gate button.',
    officialUrl: 'https://cloud.google.com/functions/docs',
    officialLabel: 'Cloud Run functions Docs',
    importantClarification:
      'Distinct from full Cloud Run services: Cloud Run functions focus on compact, event-driven code reactions rather than hosting complete multi-route web applications.',
  },
  {
    id: 'cloud-run',
    name: 'Cloud Run',
    layer: 'act',
    subtitle: 'Serverless containerised applications',
    definition:
      'A fully managed serverless platform for deploying and scaling containerised applications, APIs, dashboards, and internal remediation microservices.',
    aiopsRole:
      'Hosts both the monitored web applications (which auto-scale within policy limits) and custom internal operational APIs or self-service tools.',
    relationships: ['Cloud Monitoring', 'Workflows', 'Cloud Run functions'],
    practicalExample:
      'Runs the examination portal API and an internal diagnostic dashboard service, scaling container instances up or down according to approved traffic policies.',
    schoolAnalogy:
      'A flexible exam hall with movable partitions that opens extra seating sections when attendance grows and closes them afterward.',
    officialUrl: 'https://cloud.google.com/run/docs',
    officialLabel: 'Cloud Run Docs',
  },
  {
    id: 'workflows',
    name: 'Workflows',
    layer: 'act',
    subtitle: 'Multi-step automation orchestration',
    definition:
      'A serverless orchestration service that connects Google Cloud services and HTTP APIs into reliable, ordered multi-step workflows with retries and conditional logic.',
    aiopsRole:
      'Coordinates complete incident response sequences — gathering diagnostics, pausing for human approval on sensitive changes, executing approved steps, and verifying health.',
    relationships: ['Cloud Run functions', 'Cloud Run', 'Cloud Monitoring', 'Gemini and AI/ML'],
    practicalExample:
      'Orchestrates: (1) pull trace summary → (2) notify on-call lead → (3) wait for approval → (4) trigger approved scaling step → (5) confirm latency recovered.',
    schoolAnalogy:
      'The master emergency coordinator checklist ensuring step two only begins after step one finishes and the headteacher signs off where required.',
    officialUrl: 'https://cloud.google.com/workflows/docs',
    officialLabel: 'Workflows Docs',
  },
];

export const WORKED_EXAM_WALKTHROUGH = [
  {
    step: 1,
    serviceId: 'cloud-monitoring',
    layer: 'observe',
    title: 'Monitoring Detects Increased Response Time',
    detail: 'Cloud Monitoring sees p95 latency jump from 310 ms to 4.8 seconds and triggers an actionable alert policy.',
  },
  {
    step: 2,
    serviceId: 'cloud-logging',
    layer: 'observe',
    title: 'Logging Records Error Details',
    detail: 'Cloud Logging captures HTTP 504 timeouts and database pool exhaustion warnings across affected API instances.',
  },
  {
    step: 3,
    serviceId: 'cloud-trace',
    layer: 'observe',
    title: 'Trace Investigates the Request Path',
    detail: 'Cloud Trace reveals that 85% of request latency occurs while waiting on the exam submission database call.',
  },
  {
    step: 4,
    serviceId: 'bigquery',
    layer: 'engage',
    title: 'BigQuery Analyses Historical Patterns',
    detail: 'Engineers optionally query historical exported logs in BigQuery to compare current exam traffic against previous terms.',
  },
  {
    step: 5,
    serviceId: 'gemini-ai-ml',
    layer: 'engage',
    title: 'Gemini or ML Assists Diagnosis',
    detail: 'Anomaly detection highlights the unusual surge and Gemini Cloud Assist helps summarise the error clues for review.',
  },
  {
    step: 6,
    serviceId: 'cloud-run-functions',
    layer: 'act',
    title: 'Event-Driven Function Initiates Response',
    detail: 'A Cloud Run function reacts to the alert event, collects diagnostic context, and triggers the approved incident workflow.',
  },
  {
    step: 7,
    serviceId: 'workflows',
    layer: 'act',
    title: 'Workflows Coordinates Approval & Execution',
    detail: 'Workflows notifies the engineer, enforces human approval for production changes, and directs approved Cloud Run scaling or remediation.',
  },
  {
    step: 8,
    serviceId: 'cloud-monitoring',
    layer: 'observe',
    title: 'Monitoring Verifies Recovery',
    detail: 'The feedback loop closes: Cloud Monitoring confirms latency and error rates return to healthy baselines.',
  },
];

export const ARCHITECTURE_GUIDED_ACTIVITY = {
  question:
    'A website is experiencing slow response times during peak traffic. Which services could help collect evidence, analyse the issue, and coordinate a response? (Select all that apply — recommended core pipeline.)',
  recommendedIds: ['cloud-monitoring', 'cloud-logging', 'cloud-trace', 'gemini-ai-ml', 'workflows'],
  feedbackByService: {
    'cloud-monitoring': 'Essential for observing latency metrics, alerting on SLO breaches, and verifying recovery.',
    'cloud-logging': 'Essential for capturing detailed error messages, timeouts, and application warnings.',
    'cloud-trace': 'Essential for locating exactly which microservice or database call slows down the user request.',
    bigquery: 'Very helpful for historical trend comparison and large-scale SQL analytics, though optional for immediate live triage.',
    'gemini-ai-ml': 'Helpful for summarising error clusters, detecting anomalies, and assisting diagnosis alongside human verification.',
    'cloud-run-functions': 'Useful event-triggered glue to collect context or kick off an approved automation when an alert fires.',
    'cloud-run': 'Hosts the web service or internal operational API that scales or executes approved actions.',
    workflows: 'Ideal for orchestrating multi-step response sequences, including human approval gates before sensitive changes.',
  } as Record<string, string>,
};
