import { useEffect, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  ShieldAlert,
} from 'lucide-react';
import { NavRouteId, SimulationResultRecord } from '../types/aiops';
import {
  ContentNotice,
  ModuleFooterNav,
  PageHeader,
} from '../components/shared/ModuleChrome';

interface Module9Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (route: NavRouteId) => void;
  onSaveSimulationResult: (record: SimulationResultRecord) => void;
}

const OBSERVE_OPTIONS = [
  {
    id: 'evidence-first',
    label: 'Inspect latency metrics, error logs, and distributed traces together before changing anything.',
    points: 25,
    feedback:
      'Strong first decision. Gathering logs, metrics, and traces prevents hasty changes that could worsen an outage.',
  },
  {
    id: 'reboot-immediately',
    label: 'Immediately restart every server in production to see if speed improves.',
    points: 5,
    feedback:
      'Restarting blindly interrupts students actively submitting exams and can wipe diagnostic evidence.',
  },
  {
    id: 'ignore-briefly',
    label: 'Wait 30 minutes without checking telemetry in case the slowdown fixes itself.',
    points: 0,
    feedback:
      'During a live timed examination, ignoring elevated latency and HTTP 504 errors risks major user impact.',
  },
];

const DIAGNOSE_OPTIONS = [
  {
    id: 'db-pool-saturation',
    label: 'Database connection pool exhaustion caused by concurrent exam traffic hitting the 50-connection limit.',
    points: 25,
    feedback:
      'Correct! Traces show 85% of latency waiting on database calls, logs confirm 50/50 active connections with 128 queued requests, and metrics show traffic surged 3.4x.',
  },
  {
    id: 'isp-outage',
    label: 'Complete campus network outage disconnecting users from the cloud.',
    points: 5,
    feedback:
      'Unlikely based on evidence: requests are reaching the API gateway and timing out inside the database layer, not dropping at the edge.',
  },
  {
    id: 'css-bug',
    label: 'A minor CSS font-styling defect on the login page.',
    points: 0,
    feedback:
      'A styling bug would not saturate backend CPU to 88% or fill all 50 database connections.',
  },
  {
    id: 'under-provisioned-only',
    label: 'Insufficient front-end CPU capacity alone (database is unaffected).',
    points: 10,
    feedback:
      'Partially plausible since CPU is high (88%), but traces and logs clearly show the database pool is also saturated — adding web servers alone could overload the DB further.',
  },
];

const ACT_OPTIONS = [
  {
    id: 'coordinated-safe',
    label: 'Notify the on-call DB engineer, obtain approval to raise safe pool/read headroom, pause non-essential jobs, and then scale API instances carefully.',
    points: 30,
    outcome: {
      latency: '340 ms (recovered from 4,820 ms)',
      errors: '0.1% (recovered from 7.4%)',
      dbQueue: '2 waiting (recovered from 128)',
      status: 'Recovered Safely',
      recovered: true,
    },
    feedback:
      'Excellent judgement. Coordinating specialists, respecting change approvals, relieving the actual bottleneck first, and scaling safely produces lasting recovery.',
  },
  {
    id: 'blind-scale-web',
    label: 'Triple the number of web servers immediately without coordinating on the database pool.',
    points: 10,
    outcome: {
      latency: '4,290 ms (still degraded)',
      errors: '8.9% (worsened slightly)',
      dbQueue: '214 waiting (overloaded)',
      status: 'Still Degraded — DB Contention Increased',
      recovered: false,
    },
    feedback:
      'Adding web servers without checking downstream database capacity pushed even more concurrent requests into an already saturated connection pool.',
  },
  {
    id: 'wipe-cache-restart',
    label: 'Restart the database immediately during live exam submissions without approval.',
    points: 0,
    outcome: {
      latency: '6,800 ms (temporary drop)',
      errors: '24.0% (exam submissions failed)',
      dbQueue: 'Reset / Spike on reconnect',
      status: 'Critical Disruption Caused',
      recovered: false,
    },
    feedback:
      'Unapproved destructive restarts during peak traffic drop active user sessions and create severe risk of data loss or prolonged outage.',
  },
];

const VERIFY_OPTIONS = [
  {
    id: 'verify-metrics',
    label: 'Track p95 latency, error rate, and DB waiting queue until stable, then document findings for post-exam review.',
    points: 20,
    feedback:
      'Spot on! Closing the loop with Monitoring verification and blameless documentation ensures the issue stays resolved.',
  },
  {
    id: 'close-ticket-blindly',
    label: 'Close the incident ticket immediately without checking metrics after the change.',
    points: 0,
    feedback:
      'Without verifying post-action metrics, teams cannot confirm whether recovery actually occurred.',
  },
];

export function Module9Simulation({
  isCompleted,
  onToggleComplete,
  onNavigate,
  onSaveSimulationResult,
}: Module9Props) {
  const [stage, setStage] = useState<number>(1);
  const stageTopRef = useRef<HTMLDivElement | null>(null);
  const isFirstRenderRef = useRef<boolean>(true);
  const [evidenceTab, setEvidenceTab] = useState<'logs' | 'metrics' | 'traces'>('logs');
  const [visitedTabs, setVisitedTabs] = useState<Array<'logs' | 'metrics' | 'traces'>>(['logs']);

  useEffect(() => {
    if (isFirstRenderRef.current) {
      isFirstRenderRef.current = false;
      return;
    }
    stageTopRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }, [stage]);

  const [observeChoice, setObserveChoice] = useState<string | null>(null);
  const [diagnoseChoice, setDiagnoseChoice] = useState<string | null>(null);
  const [actChoice, setActChoice] = useState<string | null>(null);
  const [verifyChoice, setVerifyChoice] = useState<string | null>(null);

  const handleOpenEvidenceTab = (tab: 'logs' | 'metrics' | 'traces') => {
    setEvidenceTab(tab);
    setVisitedTabs((prev) => (prev.includes(tab) ? prev : [...prev, tab]));
  };

  const selectedObserve = OBSERVE_OPTIONS.find((o) => o.id === observeChoice);
  const selectedDiagnose = DIAGNOSE_OPTIONS.find((o) => o.id === diagnoseChoice);
  const selectedAct = ACT_OPTIONS.find((o) => o.id === actChoice);
  const selectedVerify = VERIFY_OPTIONS.find((o) => o.id === verifyChoice);

  const totalScore =
    (selectedObserve?.points ?? 0) +
    (selectedDiagnose?.points ?? 0) +
    (selectedAct?.points ?? 0) +
    (selectedVerify?.points ?? 0);

  const maxScore = 100;

  const getRating = (score: number) => {
    if (score >= 85) return 'Exemplary Incident Lead';
    if (score >= 60) return 'Solid Evidence-Based Responder';
    if (score >= 35) return 'Developing Responder';
    return 'Needs Practice — Review Evidence First';
  };

  const handleFinish = () => {
    const rating = getRating(totalScore);
    onSaveSimulationResult({
      score: totalScore,
      maxScore,
      rating,
      completedAt: new Date().toISOString(),
    });
    setStage(6);
  };

  const handleRestart = () => {
    setStage(1);
    setEvidenceTab('logs');
    setVisitedTabs(['logs']);
    setObserveChoice(null);
    setDiagnoseChoice(null);
    setActChoice(null);
    setVerifyChoice(null);
  };

  const stageNames = ['1. Observe', '2. Engage', '3. Diagnose', '4. Act', '5. Verify', 'Summary'];

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Module 9 of 10 · Interactive Lab"
        title="AIOps Incident Response Simulation"
        subtitle="Act as the IT operations manager during a live online examination portal slowdown. Gather evidence, evaluate root causes, pick safe approved actions, and verify recovery."
        meta={['10 min activity', 'Runs locally in browser', 'Scored 0–100']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      <ContentNotice
        kind="simulation"
        text="Every metric, log line, trace, and recovery outcome below is simulated locally in your browser for education. It does not connect to any real cloud environment."
      />

      {/* Stage Progress Bar */}
      <div ref={stageTopRef} className="scroll-mt-20">
        <nav aria-label="Simulation stages" className="flex flex-wrap gap-2">
        {stageNames.map((label, index) => {
          const stepNum = index + 1;
          const active = stage === stepNum;
          const done = stage > stepNum;
          return (
            <div
              key={label}
              className={`px-3 py-1.5 rounded-lg text-xs font-medium border ${
                active
                  ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                  : done
                  ? 'bg-emerald-50 text-emerald-900 border-emerald-200'
                  : 'bg-white text-slate-500 border-slate-200'
              }`}
            >
              {label}
            </div>
          );
        })}
        </nav>
      </div>

      {/* Main Simulation Stage Card */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 animate-soft-enter" key={stage}>
        {stage === 1 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-mono font-semibold text-amber-700 mb-1">
                Stage 1 · Observe the Alert Signals
              </p>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Online Examination Portal Is Running Slowly
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed max-w-3xl">
                Halfway through a major scheduled exam, the monitoring desk displays the simulated status snapshot below.
              </p>
            </div>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
              {[
                { label: 'p95 Response Time', value: '4,820 ms', note: 'Baseline: 310 ms (Elevated)' },
                { label: 'HTTP 5xx Error Rate', value: '7.4%', note: 'Baseline: 0.1% (Critical)' },
                { label: 'API CPU Utilisation', value: '88%', note: 'Baseline: 42% (High)' },
                { label: 'Affected Access', value: 'Partial', note: 'Submission timeouts reported' },
              ].map((m) => (
                <div key={m.label} className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                  <p className="text-xs text-slate-500">{m.label}</p>
                  <p className="text-2xl font-bold font-mono tabular-nums text-[#0B1F3A] mt-1">
                    {m.value}
                  </p>
                  <p className="text-[11px] text-amber-800 mt-1">{m.note}</p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold text-[#0B1F3A]">
                What should you do first?
              </h3>
              {OBSERVE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={observeChoice === opt.id}
                  onClick={() => setObserveChoice(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer ${
                    observeChoice === opt.id
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-500'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {selectedObserve && (
              <div className="rounded-lg bg-sky-50 border border-sky-200 p-4 text-sm text-slate-800">
                <strong>Feedback (+{selectedObserve.points} pts): </strong>
                {selectedObserve.feedback}
              </div>
            )}

            <div className="flex justify-end pt-2">
              <button
                type="button"
                disabled={!observeChoice}
                onClick={() => setStage(2)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4E] disabled:opacity-40 cursor-pointer"
              >
                <span>Proceed to Engage (Inspect Evidence)</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {stage === 2 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-mono font-semibold text-sky-700 mb-1">
                Stage 2 · Engage & Inspect Simulated Evidence
              </p>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Examine Logs, Metrics, and Traces
              </h2>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Switch across all three simulated telemetry views before making your diagnosis in the next step.
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3">
              <div className="flex flex-wrap gap-1 p-1 bg-slate-100 rounded-lg w-fit">
                {(
                  [
                    { id: 'logs', label: 'Simulated Logs' },
                    { id: 'metrics', label: 'Simulated Metrics' },
                    { id: 'traces', label: 'Simulated Traces' },
                  ] as const
                ).map((tab) => {
                  const visited = visitedTabs.includes(tab.id);
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleOpenEvidenceTab(tab.id)}
                      className={`inline-flex items-center gap-1.5 px-4 py-2 text-xs sm:text-sm font-medium rounded-md cursor-pointer transition-colors ${
                        evidenceTab === tab.id
                          ? 'bg-white text-[#0B1F3A] shadow-sm'
                          : 'text-slate-600 hover:text-[#0B1F3A]'
                      }`}
                    >
                      <span>{tab.label}</span>
                      {visited && (
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-700" aria-label="Reviewed" />
                      )}
                    </button>
                  );
                })}
              </div>
              <span className="text-xs font-mono tabular-nums text-slate-600">
                Evidence reviewed: {visitedTabs.length} / 3
              </span>
            </div>

            <div className="rounded-xl bg-[#0B1F3A] text-sky-100 p-5 overflow-x-auto">
              {evidenceTab === 'logs' && (
                <pre className="text-xs sm:text-[13px] font-mono leading-relaxed whitespace-pre">
{`09:14:03Z WARN  exam-api       response_time_p95=4820ms baseline=310ms
09:14:07Z ERROR exam-api       POST /api/submit status=504 reason="upstream timeout"
09:14:11Z WARN  exam-db-pool   active_connections=50/50 waiting_requests=128
09:14:15Z INFO  deploy-audit   last_deployment="2 days ago" (no recent code change)`}
                </pre>
              )}
              {evidenceTab === 'metrics' && (
                <pre className="text-xs sm:text-[13px] font-mono leading-relaxed whitespace-pre">
{`Concurrent active students : 4,120 (normal baseline: 1,200 — 3.4x surge)
Web API CPU utilisation    : 88% across 3 warm instances
Database connections used  : 50 / 50 (100% saturated)
Database waiting queue     : 128 pending requests (baseline: 0)`}
                </pre>
              )}
              {evidenceTab === 'traces' && (
                <pre className="text-xs sm:text-[13px] font-mono leading-relaxed whitespace-pre">
{`Trace ID: sim-9041 (POST /api/submit — Total 4,820 ms)
  ├─ API Gateway routing        :    25 ms  (0.5%)
  ├─ Authentication check       :   110 ms  (2.3%)
  ├─ Submission service logic   :   585 ms (12.1%)
  └─ Waiting on DB connection   : 4,100 ms (85.1%)  <-- Primary delay`}
                </pre>
              )}
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStage(1)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={() => setStage(3)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4E] cursor-pointer"
              >
                <span>Proceed to Diagnose</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {stage === 3 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-mono font-semibold text-sky-700 mb-1">
                Stage 3 · Evidence-Based Diagnosis
              </p>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Which Root Cause Best Fits the Evidence?
              </h2>
            </div>

            <div className="space-y-3">
              {DIAGNOSE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={diagnoseChoice === opt.id}
                  onClick={() => setDiagnoseChoice(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer ${
                    diagnoseChoice === opt.id
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-500'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {selectedDiagnose && (
              <div className="rounded-lg bg-sky-50 border border-sky-200 p-4 text-sm text-slate-800">
                <strong>Feedback (+{selectedDiagnose.points} pts): </strong>
                {selectedDiagnose.feedback}
              </div>
            )}

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStage(2)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Back to Evidence
              </button>
              <button
                type="button"
                disabled={!diagnoseChoice}
                onClick={() => setStage(4)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4E] disabled:opacity-40 cursor-pointer"
              >
                <span>Proceed to Act</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {stage === 4 && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-mono font-semibold text-sky-700 mb-1">
                Stage 4 · Choose an Appropriate Response
              </p>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Select Your Action Plan
              </h2>
            </div>

            <div className="rounded-xl bg-amber-50/70 border border-amber-200 p-4 flex items-start gap-3 text-sm text-slate-800">
              <ShieldAlert className="w-5 h-5 text-amber-800 shrink-0 mt-0.5" aria-hidden="true" />
              <p className="leading-relaxed">
                <strong>Safety Principle:</strong> Real production changes always require proper permissions, testing, rollback awareness, and appropriate human approval — especially during live exams.
              </p>
            </div>

            <div className="space-y-3">
              {ACT_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={actChoice === opt.id}
                  onClick={() => setActChoice(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer ${
                    actChoice === opt.id
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-500'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            {selectedAct && (
              <div className="rounded-lg bg-sky-50 border border-sky-200 p-4 text-sm text-slate-800">
                <strong>Feedback (+{selectedAct.points} pts): </strong>
                {selectedAct.feedback}
              </div>
            )}

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStage(3)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                disabled={!actChoice}
                onClick={() => setStage(5)}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4E] disabled:opacity-40 cursor-pointer"
              >
                <span>Proceed to Verify Results</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {stage === 5 && selectedAct && (
          <div className="space-y-6">
            <div>
              <p className="text-xs font-mono font-semibold text-sky-700 mb-1">
                Stage 5 · Verify Simulated Recovery
              </p>
              <h2 className="text-2xl font-bold text-[#0B1F3A]">
                Post-Action System Status
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Response Time</p>
                <p className="text-sm font-bold font-mono text-[#0B1F3A] mt-1">
                  {selectedAct.outcome.latency}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-xs text-slate-500">Error Rate</p>
                <p className="text-sm font-bold font-mono text-[#0B1F3A] mt-1">
                  {selectedAct.outcome.errors}
                </p>
              </div>
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <p className="text-xs text-slate-500">DB Waiting Queue</p>
                <p className="text-sm font-bold font-mono text-[#0B1F3A] mt-1">
                  {selectedAct.outcome.dbQueue}
                </p>
              </div>
              <div
                className={`rounded-xl border p-4 flex items-center gap-2 ${
                  selectedAct.outcome.recovered
                    ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                    : 'bg-red-50 border-red-200 text-red-950'
                }`}
              >
                {selectedAct.outcome.recovered ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertTriangle className="w-5 h-5 text-red-700 shrink-0" aria-hidden="true" />
                )}
                <span className="text-sm font-bold">{selectedAct.outcome.status}</span>
              </div>
            </div>

            {/* Simulated Latency Timeline Curve */}
            <div className="rounded-xl bg-slate-50 border border-slate-200 p-4 sm:p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                <p className="text-xs font-semibold text-[#0B1F3A]">
                  Simulated p95 Response Time Trajectory (ms)
                </p>
                <span className="text-[11px] font-mono text-slate-500">
                  Healthy baseline: ~310 ms
                </span>
              </div>
              <svg
                viewBox="0 0 640 160"
                className="w-full h-36 sm:h-40 overflow-visible"
                role="img"
                aria-label={`Simulated response time curve showing recovery outcome: ${selectedAct.outcome.status}`}
              >
                {/* Gridlines */}
                <line x1="48" y1="20" x2="620" y2="20" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="48" y1="75" x2="620" y2="75" stroke="#e2e8f0" strokeWidth="1" />
                <line x1="48" y1="130" x2="620" y2="130" stroke="#cbd5e1" strokeWidth="1" />
                {/* Baseline threshold */}
                <line
                  x1="48"
                  y1="120"
                  x2="620"
                  y2="120"
                  stroke="#059669"
                  strokeWidth="1.5"
                  strokeDasharray="4 4"
                />
                {/* Y-axis labels */}
                <text x="40" y="24" textAnchor="end" className="fill-slate-500 text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>6000</text>
                <text x="40" y="79" textAnchor="end" className="fill-slate-500 text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>3000</text>
                <text x="40" y="133" textAnchor="end" className="fill-slate-500 text-[10px]" style={{ fontFamily: 'var(--font-mono)' }}>0</text>
                {/* X-axis labels */}
                <text x="60" y="148" className="fill-slate-500 text-[10px]" style={{ fontFamily: 'var(--font-sans)' }}>09:00 Normal</text>
                <text x="240" y="148" textAnchor="middle" className="fill-slate-500 text-[10px]" style={{ fontFamily: 'var(--font-sans)' }}>09:14 Spike</text>
                <text x="410" y="148" textAnchor="middle" className="fill-slate-500 text-[10px]" style={{ fontFamily: 'var(--font-sans)' }}>Action Applied</text>
                <text x="615" y="148" textAnchor="end" className="fill-slate-500 text-[10px]" style={{ fontFamily: 'var(--font-sans)' }}>09:30 Result</text>
                {/* Response curve based on chosen action */}
                <path
                  d={
                    selectedAct.id === 'coordinated-safe'
                      ? 'M 60 121 L 150 120 L 210 72 L 265 40 L 350 42 L 420 68 L 500 108 L 610 119'
                      : selectedAct.id === 'blind-scale-web'
                      ? 'M 60 121 L 150 120 L 210 72 L 265 40 L 350 42 L 420 46 L 500 49 L 610 51'
                      : 'M 60 121 L 150 120 L 210 72 L 265 40 L 350 42 L 415 16 L 510 26 L 610 38'
                  }
                  fill="none"
                  stroke={selectedAct.outcome.recovered ? '#0284c7' : '#dc2626'}
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <circle
                  cx="265"
                  cy="40"
                  r="4"
                  fill="#d97706"
                />
                <circle
                  cx="610"
                  cy={
                    selectedAct.id === 'coordinated-safe'
                      ? '119'
                      : selectedAct.id === 'blind-scale-web'
                      ? '51'
                      : '38'
                  }
                  r="4.5"
                  fill={selectedAct.outcome.recovered ? '#059669' : '#dc2626'}
                />
              </svg>
            </div>

            <div className="space-y-3">
              <h3 className="text-base font-bold text-[#0B1F3A]">
                How do you complete the incident cycle?
              </h3>
              {VERIFY_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={verifyChoice === opt.id}
                  onClick={() => setVerifyChoice(opt.id)}
                  className={`w-full text-left p-4 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer ${
                    verifyChoice === opt.id
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                      : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-500'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>

            <div className="flex justify-between pt-2">
              <button
                type="button"
                onClick={() => setStage(4)}
                className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Change Action
              </button>
              <button
                type="button"
                disabled={!verifyChoice}
                onClick={handleFinish}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4E] disabled:opacity-40 cursor-pointer"
              >
                <span>View Simulation Summary</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}

        {stage === 6 && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-slate-200">
              <div>
                <p className="text-xs font-mono font-semibold text-sky-700">
                  Simulation Complete
                </p>
                <h2 className="text-2xl font-bold text-[#0B1F3A] mt-0.5">
                  {getRating(totalScore)}
                </h2>
              </div>
              <div className="text-left sm:text-right">
                <p className="text-xs text-slate-500">Total Score</p>
                <p className="text-4xl font-bold font-mono tabular-nums text-[#0B1F3A]">
                  {totalScore} <span className="text-lg font-normal text-slate-400">/ {maxScore}</span>
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <h3 className="font-bold text-[#0B1F3A] mb-1.5">Recommended Approach</h3>
                <p className="text-slate-700 leading-relaxed">
                  Inspect metrics, logs, and traces together first → identify the real bottleneck (database connection pool exhaustion under exam surge) → coordinate specialists and obtain approval before relieving DB contention and scaling web instances → verify recovery metrics and document lessons learned.
                </p>
              </div>
              <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-4">
                <h3 className="font-bold text-[#0B1F3A] mb-1.5">Key Lessons Learned</h3>
                <ul className="space-y-1.5 text-slate-700 list-disc pl-5">
                  <li>Never scale one tier blindly without checking downstream bottlenecks.</li>
                  <li>Production changes require permissions, testing, and appropriate approval.</li>
                  <li>A fix is only confirmed when Monitoring shows latency and error rates recovered.</li>
                </ul>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 pt-2">
              <button
                type="button"
                onClick={handleRestart}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4E] cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Restart Simulation</span>
              </button>
              <button
                type="button"
                onClick={() => onNavigate('assessment')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg border border-slate-300 bg-white text-slate-800 text-sm font-medium hover:bg-slate-50 cursor-pointer"
              >
                <span>Take Knowledge Assessment</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </section>

      <ModuleFooterNav
        prevId="cloud-architecture"
        nextId="assessment"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
