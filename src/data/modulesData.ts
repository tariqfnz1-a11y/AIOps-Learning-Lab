import { StageKey } from '../types/aiops';

export interface ConceptPair {
  id: string;
  title: string;
  definition: string;
  schoolAnalogy: string;
  realITReality: string;
  keyTakeaway: string;
}

export const FUNDAMENTAL_CONCEPTS: ConceptPair[] = [
  {
    id: 'what-is-aiops',
    title: 'What AIOps Means',
    definition:
      'AIOps stands for Artificial Intelligence for IT Operations. It combines large-scale operational data (logs, metrics, traces, and events) with analytics and machine learning to help IT teams detect issues faster, understand root causes, and automate safe responses.',
    schoolAnalogy:
      'Imagine a school principal supported by a smart assistant that reads daily attendance sheets, classroom temperature logs, bus schedules, and exam hall reports together — highlighting early warning signs before a small disruption affects the entire school.',
    realITReality:
      'In real IT systems, software tools ingest millions of machine-generated signals per minute across servers, containers, databases, and networks. Algorithms group related alerts, spot unusual patterns against historical baselines, and surface probable causes to human engineers.',
    keyTakeaway: 'AIOps helps teams move from manual firefighting to evidence-based, proactive operations.',
  },
  {
    id: 'why-needed',
    title: 'Why Organisations Need AIOps',
    definition:
      'Modern cloud applications generate far more telemetry data and alert volume than human operators can manually read. Without intelligent filtering and correlation, important incidents get buried under noise — a problem called alert fatigue.',
    schoolAnalogy:
      'If every classroom sent 50 paper notes to the office every hour for minor squeaks, lost pencils, and open windows, the office might miss an urgent note about a power failure in the science lab.',
    realITReality:
      'Distributed microservices produce cascading symptoms: a single slow database query can trigger hundreds of timeout alerts across front-end services, API gateways, and mobile apps. AIOps correlates those alerts into one actionable incident.',
    keyTakeaway: 'More monitoring tools alone do not create clarity; correlation and prioritisation do.',
  },
  {
    id: 'ai-and-it-ops',
    title: 'Relationship Between AI and IT Operations',
    definition:
      'IT Operations keeps digital systems reliable, fast, secure, and available. AI adds pattern recognition, statistical anomaly detection, clustering, and natural-language assistance on top of established observability and automation practices.',
    schoolAnalogy:
      'Experienced teachers and administrators still make the final school decisions. A smart timetable and reporting tool simply spots attendance drops or room conflicts faster than checking binders by hand.',
    realITReality:
      'AI does not replace engineering judgement, architecture design, or operational governance. Its outputs are probabilistic recommendations that require verification, clear permissions, and human oversight for high-impact production changes.',
    keyTakeaway: 'AI amplifies IT operations teams; it does not eliminate the need for skilled engineers.',
  },
  {
    id: 'ml-automation-analytics',
    title: 'Role of Machine Learning, Analytics, and Automation',
    definition:
      'Three distinct capabilities power AIOps together: analytics summarises and queries historical data, machine learning detects anomalies and patterns that change over time, and automation executes repeatable, pre-approved workflows.',
    schoolAnalogy:
      'Analytics creates the term report showing average tardiness by Monday morning. Machine learning notices an unusual dip in attendance only during heavy rain week. Automation sends a scheduled reminder message once the headteacher approves the policy.',
    realITReality:
      'Big data warehouses handle SQL queries over historical records; ML models detect seasonal spikes or log anomalies; and automation engines run health checks, open tickets, notify on-call teams, or scale approved compute resources.',
    keyTakeaway: 'Analytics explains what happened, ML highlights patterns and anomalies, and automation executes approved steps.',
  },
];

export const TRADITIONAL_VS_AIOPS_ROWS = [
  {
    dimension: 'Monitoring Approach',
    traditional: 'Relies on fixed static thresholds (e.g., alert whenever CPU exceeds 80%).',
    aiops: 'Uses dynamic baselines alongside static rules to account for time-of-day and seasonal load.',
  },
  {
    dimension: 'Alert Handling',
    traditional: 'Sends separate alerts for each symptom, causing alert storms and fatigue.',
    aiops: 'Correlates related alerts into grouped incidents so teams see one coherent story.',
  },
  {
    dimension: 'Root Cause Investigation',
    traditional: 'Engineers manually search across disconnected dashboards and log files.',
    aiops: 'Links logs, metrics, and traces with analytics to surface likely causes faster.',
  },
  {
    dimension: 'Response Posture',
    traditional: 'Mostly reactive — teams act after users report slowness or outages.',
    aiops: 'Increasingly proactive — teams spot rising error trends before broad user impact.',
  },
  {
    dimension: 'Remediation Actions',
    traditional: 'Manual runbooks executed step by step by on-call engineers.',
    aiops: 'Assisted diagnostics and automated, permission-controlled workflows for repeatable fixes.',
  },
  {
    dimension: 'Scaling With Complexity',
    traditional: 'Requires adding more staff linearly as cloud services multiply.',
    aiops: 'Handles high telemetry volume while letting engineers focus on higher-value reliability work.',
  },
];

export const DEVOPS_VS_AIOPS = [
  {
    aspect: 'Primary Focus',
    devops: 'Software delivery lifecycle: building, testing, releasing, and running applications rapidly.',
    aiops: 'Operational intelligence: observing systems, analysing telemetry, and accelerating incident response.',
  },
  {
    aspect: 'Key Question Answered',
    devops: 'How can development and operations collaborate to deliver reliable software faster?',
    aiops: 'How can analytics and AI help teams detect, diagnose, and resolve operational issues at scale?',
  },
  {
    aspect: 'Typical Practices / Tools',
    devops: 'CI/CD pipelines, Infrastructure as Code, automated testing, version control, containerisation.',
    aiops: 'Log aggregation, anomaly detection, event correlation, root cause assistance, automated runbooks.',
  },
  {
    aspect: 'Relationship',
    devops: 'Provides the cultural foundation, automation habits, and telemetry pipelines.',
    aiops: 'Enhances DevOps feedback loops by turning high-volume operational signals into clear insights.',
  },
  {
    aspect: 'School Analogy',
    devops: 'Teachers and technicians working together smoothly to prepare, test, and run a new exam system.',
    aiops: 'The intelligent monitoring desk that watches the exam system live, flags trouble, and helps solve it quickly.',
  },
];

export interface StageDetail {
  key: StageKey;
  order: number;
  title: string;
  tagline: string;
  definition: string;
  purpose: string;
  inputs: string[];
  realITExample: string;
  schoolAnalogy: string;
  possibleOutcome: string;
  guidingQuestion: string;
}

export const THREE_STAGES: StageDetail[] = [
  {
    key: 'observe',
    order: 1,
    title: 'Observe',
    tagline: 'Collect logs, metrics, traces, and events',
    definition:
      'Observe is the foundation stage where operational telemetry is gathered continuously from infrastructure, applications, databases, networks, and cloud platforms.',
    purpose:
      'Build reliable, unified visibility into what every part of the system is actually doing so decisions rest on evidence rather than guesswork.',
    inputs: [
      'Logs — timestamped text or structured records of discrete events and errors.',
      'Metrics — numerical measurements tracked over time such as CPU, memory, latency, or request count.',
      'Traces — step-by-step journeys showing how a single user request travels across services.',
      'Events — state changes such as deployments, configuration edits, or scaling actions.',
    ],
    realITExample:
      'During an online university examination, monitoring records response time rising from 250 ms to 3.4 seconds, logging captures database connection timeout entries, and tracing reveals most latency occurs inside the authentication API call.',
    schoolAnalogy:
      'A school keeps attendance registers (logs), tracks average hallway noise or queue times every five minutes (metrics), and follows a single student’s trip from entry gate to exam seat (trace).',
    possibleOutcome:
      'Complete, searchable evidence replaces vague complaints like "the system feels slow today."',
    guidingQuestion: 'What signals are telling us something changed, and where are they coming from?',
  },
  {
    key: 'engage',
    order: 2,
    title: 'Engage',
    tagline: 'Analyse data, investigate problems, and generate insights',
    definition:
      'Engage transforms raw observability data into understanding through correlation, anomaly detection, historical analysis, collaboration, and AI-assisted investigation.',
    purpose:
      'Reduce alert noise, distinguish root causes from downstream symptoms, and help engineers decide which corrective action makes sense.',
    inputs: [
      'Correlated alert groups combining related symptoms into one incident.',
      'Historical baselines and SQL analytics comparing today’s pattern to previous weeks.',
      'Anomaly signals highlighting sudden deviations in latency, errors, or resource usage.',
      'Natural-language summaries that help operators inspect unfamiliar error messages faster.',
    ],
    realITExample:
      'Instead of firing 140 disconnected alerts across web servers, the platform groups them into a single incident, compares current traffic with last semester’s exam peak, and highlights a recent connection-pool misconfiguration.',
    schoolAnalogy:
      'The deputy head reviews the morning attendance sheet, bus delay log, and weather report together and notices that late arrivals only happened on the north route after a road detour.',
    possibleOutcome:
      'Engineers spend minutes verifying the likely root cause instead of hours wading through unrelated alerts.',
    guidingQuestion: 'Why is this happening, which users are affected, and what evidence supports our hypothesis?',
  },
  {
    key: 'act',
    order: 3,
    title: 'Act',
    tagline: 'Recommend or execute appropriate corrective actions',
    definition:
      'Act closes the operational loop by recommending fixes, alerting the right team, coordinating multi-step workflows, or executing safe, pre-approved automated responses.',
    purpose:
      'Restore service health quickly, reduce repetitive manual toil, and feed verification results back into Observe so teams confirm recovery.',
    inputs: [
      'Clear incident tickets and escalation notifications with diagnostic context.',
      'Pre-approved automation workflows (scaling instances, clearing safe caches, pausing bad rollouts).',
      'Human-in-the-loop approval gates for sensitive production or database changes.',
      'Post-action monitoring checks confirming latency and error rates return to normal.',
    ],
    realITExample:
      'An approved workflow notifies the on-call engineer, triggers controlled horizontal scaling for the examination web tier, tracks recovery metrics, and logs every action for later review.',
    schoolAnalogy:
      'After confirming the north bus delay, the school notifies affected teachers, opens a second check-in desk for late students, and verifies that everyone is seated calmly before extending the reading period.',
    possibleOutcome:
      'Faster, safer recovery with clear accountability — followed by continuous monitoring to ensure the fix holds.',
    guidingQuestion: 'What is the safest, authorised action right now, and how will we verify that it worked?',
  },
];

export interface MaturityLevel {
  level: number;
  name: string;
  tagline: string;
  canDo: string[];
  stillDifficult: string[];
  nextStep: string;
  schoolAnalogy: string;
}

export const MATURITY_LEVELS: MaturityLevel[] = [
  {
    level: 1,
    name: 'Reactive',
    tagline: 'Respond after problems disrupt users',
    canDo: [
      'Monitor individual components separately using basic uptime checks and static alerts.',
      'Respond to outages when users or helpdesk tickets report failures.',
      'Maintain informal troubleshooting habits relying on individual team memory.',
    ],
    stillDifficult: [
      'Spotting issues before users complain.',
      'Managing high alert volume across disconnected dashboards.',
      'Measuring recurring patterns across weeks or months.',
    ],
    nextStep:
      'Consolidate logs, metrics, and alert sources into shared observability tools so every team looks at the same evidence.',
    schoolAnalogy:
      'The school only discovers a classroom projector is broken when a teacher walks down to the office after class has already started.',
  },
  {
    level: 2,
    name: 'Integrated',
    tagline: 'Connect data sources into shared visibility',
    canDo: [
      'Collect logs, metrics, traces, and ticketing events in centralised dashboards.',
      'Reduce duplicate alerts through basic grouping and routing rules.',
      'Share consistent incident timelines across development and operations teams.',
    ],
    stillDifficult: [
      'Automatically distinguishing root causes from cascading symptoms.',
      'Predicting capacity shortfalls before peak events.',
      'Speeding up manual runbook steps during off-hours incidents.',
    ],
    nextStep:
      'Introduce baseline analytics and machine-learning correlation to detect unusual behaviour rather than relying solely on fixed thresholds.',
    schoolAnalogy:
      'Every classroom reports equipment status into one shared office binder, so staff can look up issues quickly — though someone still reads every entry manually.',
  },
  {
    level: 3,
    name: 'Analytical',
    tagline: 'Find patterns, anomalies, and likely causes',
    canDo: [
      'Detect abnormal spikes or drops using dynamic baselines and historical trends.',
      'Correlate events across multiple services to lower alert fatigue significantly.',
      'Use query analytics and AI-assisted summaries to investigate root causes faster.',
    ],
    stillDifficult: [
      'Acting before a developing trend becomes an outage.',
      'Consistently recommending the best remediation option under time pressure.',
      'Automating complex multi-step recovery workflows safely.',
    ],
    nextStep:
      'Pair analytical insights with documented playbooks, risk assessments, and structured recommendations validated by experienced engineers.',
    schoolAnalogy:
      'The school analyses a full year of maintenance records and discovers projectors usually overheat during hot afternoon exams in upstairs rooms.',
  },
  {
    level: 4,
    name: 'Prescriptive',
    tagline: 'Recommend proven actions with human approval',
    canDo: [
      'Generate ranked remediation suggestions grounded in historical incident outcomes.',
      'Predict likely resource bottlenecks ahead of scheduled peaks like exams or sales.',
      'Trigger semi-automated runbooks where engineers approve sensitive steps with one click.',
    ],
    stillDifficult: [
      'Handling routine, low-risk incidents end to end without manual intervention.',
      'Continuously retraining models and validating recommendation quality across fast-changing apps.',
    ],
    nextStep:
      'Test well-understood, low-risk playbooks rigorously so selected routine actions can run automatically with strict guardrails and audit logs.',
    schoolAnalogy:
      'Before an afternoon exam, the system warns the coordinator which rooms may overheat and recommends booking spare fans and shifting two classes — awaiting final sign-off.',
  },
  {
    level: 5,
    name: 'Automated',
    tagline: 'Execute safe, governed self-healing workflows',
    canDo: [
      'Automatically detect, verify, and remediate well-tested, low-risk issues.',
      'Verify recovery continuously through monitoring checks and roll back if metrics worsen.',
      'Reserve human engineer attention for novel incidents, architecture improvements, and governance.',
    ],
    stillDifficult: [
      'Preventing over-automation on unfamiliar or high-risk changes.',
      'Keeping permissions, audit trails, and fallback controls strictly up to date.',
    ],
    nextStep:
      'Maintain continuous review: audit automated decisions, update runbooks after major architecture changes, and keep humans firmly accountable for policy.',
    schoolAnalogy:
      'Classroom sensors adjust ventilation automatically before temperatures climb, notify the caretaker only if cooling fails, and record every adjustment in the safety log.',
  },
];

export const TYPES_COMPARISON_ROWS = [
  {
    dimension: 'Scope of Analysis',
    domainCentric: 'Focuses on one specific technology layer (e.g., network only, database only, or application performance).',
    domainAgnostic: 'Collects and correlates data across multiple layers, clouds, vendors, and tools.',
  },
  {
    dimension: 'Primary Strength',
    domainCentric: 'Deep specialised diagnostics using knowledge built specifically for that domain.',
    domainAgnostic: 'Big-picture cross-domain visibility that connects symptoms across separate silos.',
  },
  {
    dimension: 'Typical Examples',
    domainCentric: 'An AI engine built into a network switch controller, a database query optimiser, or an APM tool.',
    domainAgnostic: 'An enterprise event-correlation platform ingesting logs, cloud metrics, ITSM tickets, and CI/CD events.',
  },
  {
    dimension: 'Main Limitation',
    domainCentric: 'Can miss causes outside its own silo (e.g., a network tool unaware of a bad code release).',
    domainAgnostic: 'Needs careful data normalisation and integration to interpret specialised telemetry deeply.',
  },
  {
    dimension: 'Common Real-World Strategy',
    domainCentric: 'Often adopted quickly by a specialist team needing deep fixes in one area.',
    domainAgnostic: 'Often adopted by larger organisations seeking unified incident management across teams.',
  },
  {
    dimension: 'School Analogy',
    domainCentric: 'A specialist librarian using smart catalog software strictly for book borrowing and late returns.',
    domainAgnostic: 'A school-wide operations desk connecting library, bus transport, attendance, and exam hall schedules.',
  },
];

export interface ClassificationScenario {
  id: string;
  scenario: string;
  correctType: 'domain-centric' | 'domain-agnostic';
  explanation: string;
}

export const TYPES_QUIZ_SCENARIOS: ClassificationScenario[] = [
  {
    id: 's1',
    scenario: 'A database performance tool automatically detects slow SQL queries and suggests missing indexes inside the database tier.',
    correctType: 'domain-centric',
    explanation: 'It specialises deeply in a single technology domain (databases) rather than correlating signals across unrelated teams or platforms.',
  },
  {
    id: 's2',
    scenario: 'An operations platform combines cloud server metrics, recent code deployment logs, firewall alerts, and helpdesk tickets to identify why checkout slowed down.',
    correctType: 'domain-agnostic',
    explanation: 'It connects telemetry across multiple domains (infrastructure, software delivery, security, and ticketing) for end-to-end correlation.',
  },
  {
    id: 's3',
    scenario: 'A wireless network controller analyses radio interference patterns across campus access points to balance student laptop connections.',
    correctType: 'domain-centric',
    explanation: 'Its intelligence is tailored specifically to wireless networking behaviour inside one domain.',
  },
  {
    id: 's4',
    scenario: 'A central incident platform merges alerts from Google Cloud, on-premises servers, and an external payment gateway into one prioritised incident queue.',
    correctType: 'domain-agnostic',
    explanation: 'Because it spans multiple environments and vendors without being tied to one layer, it is domain-agnostic.',
  },
];

export interface BenefitUseCase {
  id: string;
  category: 'benefit' | 'use-case';
  title: string;
  shortSummary: string;
  detail: string;
  itExample: string;
  schoolAnalogy: string;
}

export const BENEFITS_AND_USE_CASES: BenefitUseCase[] = [
  {
    id: 'business-agility',
    category: 'benefit',
    title: 'Business Agility',
    shortSummary: 'Support faster digital service changes without sacrificing stability.',
    detail: 'By catching regressions quickly after deployments, teams can release new features confidently instead of halting updates for lengthy manual checks.',
    itExample: 'An education portal releases an improved assignment upload flow and monitors error baselines automatically during the first hour.',
    schoolAnalogy: 'A school tries a new timetable format with confidence because feedback highlights clashes immediately on day one.',
  },
  {
    id: 'cost-efficiency',
    category: 'benefit',
    title: 'Cost Efficiency',
    shortSummary: 'Spot wasted cloud capacity and prevent expensive unplanned downtime.',
    detail: 'Analytics reveals idle virtual machines, over-provisioned storage, and inefficient workloads alongside reducing revenue or productivity loss during outages.',
    itExample: 'Historical usage reports identify test environments running unused every weekend and schedule safe shutdowns after team review.',
    schoolAnalogy: 'Tracking evening electricity use shows unused hall lights left on all night, reducing monthly utility bills.',
  },
  {
    id: 'user-experience',
    category: 'benefit',
    title: 'User Experience',
    shortSummary: 'Keep websites, portals, and apps responsive for everyday users.',
    detail: 'Detecting latency creep early prevents slow loading pages, failed logins, and abandoned tasks for customers, students, or staff.',
    itExample: 'Monitoring catches rising login page response time from 300 ms to 1.8 s before students begin submitting timed exams.',
    schoolAnalogy: 'Opening a spare cafeteria lane when queues pass ten students keeps lunch moving smoothly.',
  },
  {
    id: 'it-productivity',
    category: 'benefit',
    title: 'IT Productivity',
    shortSummary: 'Free engineers from repetitive triage and alert noise.',
    detail: 'Automated grouping, enrichment, and summarisation cut hours spent reading duplicate notifications so staff focus on solving real engineering problems.',
    itExample: 'Instead of reviewing 200 individual timeout alerts, an on-call engineer inspects one correlated summary linked to the affected service.',
    schoolAnalogy: 'Sorting incoming office messages by urgency lets staff fix the broken boiler before filing routine stationery requests.',
  },
  {
    id: 'resilience-risk',
    category: 'benefit',
    title: 'Resilience and Risk Mitigation',
    shortSummary: 'Strengthen reliability with early warnings and audited response steps.',
    detail: 'Consistent playbooks, permission controls, and historical trend tracking reduce both the likelihood and severity of major service failures.',
    itExample: 'Structured recovery workflows keep a verified audit log of who approved each production change and how metrics responded.',
    schoolAnalogy: 'Practised fire-drill procedures and clear role sheets keep everyone calm and safe during an unexpected alarm.',
  },
  {
    id: 'proactive-monitoring',
    category: 'use-case',
    title: 'Proactive Monitoring',
    shortSummary: 'Identify abnormal trends before they cross outage thresholds.',
    detail: 'Dynamic anomaly detection highlights subtle shifts such as gradually climbing memory use or slow disk exhaustion hours ahead of impact.',
    itExample: 'A service’s memory consumption rises 4% per hour after an update; an anomaly alert prompts investigation before the container crashes.',
    schoolAnalogy: 'Noticing library shelves filling steadily alerts staff to order storage space before books stack on the floor.',
  },
  {
    id: 'automated-remediation',
    category: 'use-case',
    title: 'Automated Remediation',
    shortSummary: 'Run safe, repeatable recovery tasks automatically or with approval.',
    detail: 'Low-risk actions such as restarting a stateless worker, clearing a stale cache, or scaling capacity can execute through tested workflows with human safeguards.',
    itExample: 'When queue depth stays elevated for five minutes, an approved workflow adds two worker instances and checks whether backlog drops.',
    schoolAnalogy: 'Automatic sprinklers switch on when soil moisture drops below a tested limit, pausing automatically if rain starts.',
  },
  {
    id: 'root-cause-analysis',
    category: 'use-case',
    title: 'Root Cause Analysis',
    shortSummary: 'Separate underlying causes from noisy downstream symptoms.',
    detail: 'Event correlation and distributed tracing link failed user clicks back to the exact microservice, database lock, or recent configuration change.',
    itExample: 'Correlating traces and deployment events shows a missing cache setting inside the payment microservice caused timeouts elsewhere.',
    schoolAnalogy: 'Checking the whole morning sequence reveals a delayed school assembly came from a stuck main gate, not slow teachers.',
  },
  {
    id: 'security-operations',
    category: 'use-case',
    title: 'Security Operations',
    shortSummary: 'Surface unusual access patterns alongside operational telemetry.',
    detail: 'Combining login logs, firewall events, and service metrics helps security and operations teams detect suspicious bursts or misconfigurations faster.',
    itExample: 'An unusual spike of failed sign-in attempts from unfamiliar regions is flagged alongside elevated API gateway error rates.',
    schoolAnalogy: 'Noticing repeated unsuccessful attempts on the side-door lock alerts security promptly before anything goes missing.',
  },
  {
    id: 'alert-prioritisation',
    category: 'use-case',
    title: 'Alert Prioritisation',
    shortSummary: 'Rank incidents by actual user impact and business urgency.',
    detail: 'Instead of treating every warning equally, AIOps scores context such as affected user count, error budget burn, and service criticality.',
    itExample: 'A brief CPU spike on an internal reporting script stays low priority while an exam submission API failure immediately pages the on-call lead.',
    schoolAnalogy: 'A minor scratch on a bench waits until next week, while a blocked emergency exit gets addressed immediately.',
  },
  {
    id: 'trend-analysis',
    category: 'use-case',
    title: 'Trend Analysis',
    shortSummary: 'Use historical data to plan capacity for upcoming peaks.',
    detail: 'Long-term analytics exposes weekly, monthly, and seasonal load cycles so teams prepare infrastructure well before major deadlines or launches.',
    itExample: 'Analysing three semesters of exam logs lets the university pre-scale compute capacity one hour before exams open.',
    schoolAnalogy: 'Reviewing attendance records from past sports days tells organisers how many extra chairs and water stations to prepare.',
  },
  {
    id: 'resource-optimisation',
    category: 'use-case',
    title: 'Resource Optimisation',
    shortSummary: 'Right-size compute, storage, and database resources continuously.',
    detail: 'Balancing cost against reliability ensures critical services keep adequate headroom while over-allocated non-critical workloads are trimmed.',
    itExample: 'Right-sizing recommendations shrink oversized staging containers while preserving extra capacity on the live grading API.',
    schoolAnalogy: 'Assigning smaller tutorial rooms to 8-student clubs frees the main hall for large guest lectures.',
  },
];

export interface ImplementationStage {
  stage: number;
  title: string;
  explanation: string;
  whyItMatters: string;
  practicalITExample: string;
  schoolAnalogy: string;
  commonMistake: string;
  goodPractice: string;
}

export const IMPLEMENTATION_STAGES: ImplementationStage[] = [
  {
    stage: 1,
    title: 'Align AIOps with Business Goals',
    explanation:
      'Start by defining clear, measurable outcomes such as shortening incident resolution time, protecting peak exam availability, or reducing duplicate overnight alerts.',
    whyItMatters:
      'Buying tools without clear objectives leads to cluttered dashboards nobody trusts and difficulty demonstrating value to leadership.',
    practicalITExample:
      'An IT team sets a concrete initial goal: reduce mean time to identify root cause on the student portal by 30% over two quarters.',
    schoolAnalogy:
      'Before buying new school software, the principal defines what success looks like: fewer missed parent messages and faster attendance reporting.',
    commonMistake: 'Adopting an AIOps platform purely because it is trendy without identifying which operational pain matters most.',
    goodPractice: 'Pick one or two high-impact services, establish current baseline metrics, and review progress regularly.',
  },
  {
    stage: 2,
    title: 'Connect Event Data Sources',
    explanation:
      'Bring together telemetry from applications, cloud services, servers, networks, databases, deployment tools, and ticketing systems.',
    whyItMatters:
      'Correlation and root cause analysis cannot spot relationships if crucial data sits hidden in isolated silos.',
    practicalITExample:
      'Connect Cloud Logging, Cloud Monitoring metrics, distributed traces, and deployment notifications into a central observability pipeline.',
    schoolAnalogy:
      'Ensure the attendance office, bus coordinator, and nurse’s desk all share updates through one consistent reporting channel.',
    commonMistake: 'Connecting only infrastructure CPU alerts while leaving out application logs, traces, and recent release events.',
    goodPractice: 'Prioritise high-value sources first and document who owns each data feed.',
  },
  {
    stage: 3,
    title: 'Reduce Alert Noise',
    explanation:
      'Suppress duplicate notifications, retire stale alerts that trigger no action, and group related symptoms into single incidents.',
    whyItMatters:
      'High-volume false alarms cause alert fatigue, slowing response when a genuine outage occurs.',
    practicalITExample:
      'Review the previous 30 days of alerts, tune overly sensitive thresholds, and suppress alerts for non-production test servers during planned maintenance.',
    schoolAnalogy:
      'Stop sending emergency intercom announcements for routine reminders so everyone listens immediately when a real emergency is called.',
    commonMistake: 'Layering machine learning on top of thousands of unreviewed, broken legacy alerts.',
    goodPractice: 'Every alert that pages a human should be actionable, clear, and linked to a useful runbook.',
  },
  {
    stage: 4,
    title: 'Enrich and Normalise Data',
    explanation:
      'Standardise timestamps, severity levels, service names, and environment labels across tools, then add ownership and business-impact context.',
    whyItMatters:
      'Consistent metadata lets analytics accurately connect an error from one platform to a latency spike reported by another.',
    practicalITExample:
      'Tag every log entry and metric with consistent labels such as `service=exam-api`, `env=production`, and `team=platform`.',
    schoolAnalogy:
      'Agree on a single date format and room numbering scheme so bus, exam, and room-booking lists match cleanly.',
    commonMistake: 'Allowing different teams to label the same application with three inconsistent names across logs and tickets.',
    goodPractice: 'Adopt shared naming conventions and open schemas (such as OpenTelemetry conventions) early.',
  },
  {
    stage: 5,
    title: 'Build Remediation Workflows',
    explanation:
      'Translate proven manual troubleshooting and recovery steps into structured playbooks, notification flows, and controlled automation.',
    whyItMatters:
      'Detection alone does not restore service. Safe, documented responses cut recovery time and reduce human error during stressful incidents.',
    practicalITExample:
      'Create a workflow that gathers diagnostic logs, posts a summary to the incident channel, and requests engineer approval before scaling compute capacity.',
    schoolAnalogy:
      'Write a simple, step-by-step checklist for fire marshals and reception staff so everyone knows their role before an alarm rings.',
    commonMistake: 'Automating risky production changes (such as destructive database edits) before testing safeguards and rollback steps.',
    goodPractice: 'Start with read-only diagnostics and notifications; graduate to automated actions only with approvals, testing, and audit logs.',
  },
  {
    stage: 6,
    title: 'Ensure Data Quality',
    explanation:
      'Continuously monitor telemetry pipelines for missing logs, delayed timestamps, duplicate events, and sensitive personal data that should be redacted.',
    whyItMatters:
      'Analysing incomplete or inaccurate data produces misleading insights and erodes engineer confidence.',
    practicalITExample:
      'Run periodic checks confirming logs arrive within expected delay bounds and strip passwords or student identifiers before storage.',
    schoolAnalogy:
      'Verify each term that attendance tablets sync properly and no confidential student notes are placed on public noticeboards.',
    commonMistake: 'Treating observability pipelines as "set and forget" while silently dropping logs or storing sensitive secrets.',
    goodPractice: 'Assign ownership for data hygiene, privacy filtering, retention policies, and schema checks.',
  },
  {
    stage: 7,
    title: 'Use Open APIs and SDKs',
    explanation:
      'Choose tools and architectures built on open standards, documented APIs, and interoperable telemetry libraries so your system can evolve.',
    whyItMatters:
      'IT environments change constantly. Open interfaces prevent lock-in and make connecting new cloud or partner tools far easier.',
    practicalITExample:
      'Instrument web services with OpenTelemetry SDKs and trigger incident-management integrations through standard REST APIs and webhooks.',
    schoolAnalogy:
      'Keep student records in standard, exportable formats instead of a locked box that only one vendor can open.',
    commonMistake: 'Building brittle one-off scripts tied strictly to proprietary formats that break whenever a tool updates.',
    goodPractice: 'Prefer documented APIs, infrastructure-as-code definitions, and standard telemetry formats.',
  },
];
