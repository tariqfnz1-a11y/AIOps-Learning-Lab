import { useState } from 'react';
import {
  ArrowDown,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Eye,
  Info,
  Play,
  RefreshCw,
  RotateCcw,
  SearchCheck,
  Zap,
} from 'lucide-react';
import {
  ARCHITECTURE_GUIDED_ACTIVITY,
  CLOUD_SERVICE_NODES,
  WORKED_EXAM_WALKTHROUGH,
} from '../data/cloudData';
import { CloudServiceNode, NavRouteId, StageKey } from '../types/aiops';
import {
  ContentNotice,
  ModuleFooterNav,
  PageHeader,
  SectionHeading,
} from '../components/shared/ModuleChrome';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (route: NavRouteId) => void;
}

const LAYER_META: {
  key: StageKey;
  title: string;
  subtitle: string;
  bgClass: string;
  borderClass: string;
  headingClass: string;
  icon: typeof Eye;
}[] = [
  {
    key: 'observe',
    title: 'Layer 1 · OBSERVE',
    subtitle: 'Collect logs, numerical metrics, and distributed request traces',
    bgClass: 'bg-sky-50/70',
    borderClass: 'border-sky-200',
    headingClass: 'text-sky-900',
    icon: Eye,
  },
  {
    key: 'engage',
    title: 'Layer 2 · ENGAGE',
    subtitle: 'Run historical SQL analytics, ML anomaly detection, and AI-assisted diagnosis',
    bgClass: 'bg-slate-100/80',
    borderClass: 'border-slate-300',
    headingClass: 'text-[#0B1F3A]',
    icon: SearchCheck,
  },
  {
    key: 'act',
    title: 'Layer 3 · ACT',
    subtitle: 'Trigger events, run applications, and orchestrate approved remediation workflows',
    bgClass: 'bg-emerald-50/60',
    borderClass: 'border-emerald-200',
    headingClass: 'text-emerald-950',
    icon: Zap,
  },
];

export function Module8CloudArchitecture({
  isCompleted,
  onToggleComplete,
  onNavigate,
}: ModuleProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>('cloud-monitoring');
  const [highlightWorkflow, setHighlightWorkflow] = useState<boolean>(false);
  const [walkthroughStep, setWalkthroughStep] = useState<number | null>(null);

  // Guided Activity State
  const [pickedIds, setPickedIds] = useState<string[]>([]);
  const [activityChecked, setActivityChecked] = useState<boolean>(false);

  const selectedService: CloudServiceNode =
    CLOUD_SERVICE_NODES.find((s) => s.id === selectedServiceId) ?? CLOUD_SERVICE_NODES[0];

  const activeStepData =
    walkthroughStep !== null ? WORKED_EXAM_WALKTHROUGH[walkthroughStep] : null;

  const handleResetExplorer = () => {
    setHighlightWorkflow(false);
    setWalkthroughStep(null);
    setSelectedServiceId('cloud-monitoring');
  };

  const handleStartWalkthrough = () => {
    setHighlightWorkflow(true);
    setWalkthroughStep(0);
    setSelectedServiceId(WORKED_EXAM_WALKTHROUGH[0].serviceId);
  };

  const handleAdvanceWalkthrough = (delta: number) => {
    setWalkthroughStep((prev) => {
      const current = prev ?? 0;
      const next = Math.max(0, Math.min(WORKED_EXAM_WALKTHROUGH.length - 1, current + delta));
      setSelectedServiceId(WORKED_EXAM_WALKTHROUGH[next].serviceId);
      return next;
    });
  };

  const toggleActivityService = (id: string) => {
    setActivityChecked(false);
    setPickedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const isServiceHighlighted = (id: string) => {
    if (activeStepData) return activeStepData.serviceId === id;
    if (highlightWorkflow) return true;
    return selectedServiceId === id;
  };

  const isServiceConnected = (name: string) => {
    if (activeStepData || highlightWorkflow) return false;
    return selectedService.relationships.some(
      (rel) => rel.toLowerCase() === name.toLowerCase()
    );
  };

  const coreRecommendedCount = pickedIds.filter((id) =>
    ARCHITECTURE_GUIDED_ACTIVITY.recommendedIds.includes(id)
  ).length;
  const missingRecommended = CLOUD_SERVICE_NODES.filter(
    (s) =>
      ARCHITECTURE_GUIDED_ACTIVITY.recommendedIds.includes(s.id) &&
      !pickedIds.includes(s.id)
  );

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Module 8 of 10 · Reference Architecture"
        title="Building an AIOps Solution with Google Cloud"
        subtitle="Explore how Google Cloud services combine across Observe, Engage, and Act. Click any service node in the diagram below to view its role, relationships, school analogy, and official documentation."
        meta={['12 min read', 'Interactive architecture explorer', 'Official docs linked']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      <ContentNotice
        kind="reference"
        text="This is a conceptual reference architecture showing real Google Cloud services that can support an AIOps strategy. It is NOT a mandatory blueprint — smaller teams may only need a subset of these services (for example, Cloud Monitoring and Cloud Logging without BigQuery or custom ML models)."
      />

      {/* Interactive Architecture Explorer */}
      <section aria-labelledby="explorer-heading" className="space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4">
          <div>
            <h2 id="explorer-heading" className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
              Interactive Google Cloud Architecture Explorer
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Select any service to open its full explanation panel, or run the 8-step examination portal walkthrough.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleStartWalkthrough}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs sm:text-sm font-medium hover:bg-[#132B4E] transition-colors cursor-pointer"
            >
              <Play className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Explain Step by Step</span>
            </button>
            <button
              type="button"
              onClick={() => {
                setWalkthroughStep(null);
                setHighlightWorkflow((v) => !v);
              }}
              aria-pressed={highlightWorkflow && walkthroughStep === null}
              className={`inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                highlightWorkflow && walkthroughStep === null
                  ? 'bg-sky-100 border-sky-500 text-[#0B1F3A]'
                  : 'bg-white border-slate-300 text-slate-700 hover:bg-slate-50'
              }`}
            >
              <RefreshCw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{highlightWorkflow && walkthroughStep === null ? 'Showing Full Flow' : 'Highlight Full Flow'}</span>
            </button>
            <button
              type="button"
              onClick={handleResetExplorer}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-xs sm:text-sm font-medium hover:bg-slate-50 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>
        </div>

        {/* Active Step-by-Step Banner */}
        {activeStepData && (
          <div className="rounded-xl bg-[#0B1F3A] text-white p-5 flex flex-col md:flex-row md:items-center justify-between gap-4 animate-soft-enter">
            <div className="max-w-2xl">
              <p className="text-xs font-mono text-sky-300 tabular-nums">
                Step {activeStepData.step} of {WORKED_EXAM_WALKTHROUGH.length} · {activeStepData.layer.toUpperCase()} Layer
              </p>
              <h3 className="text-lg font-bold mt-0.5">{activeStepData.title}</h3>
              <p className="text-sm text-slate-200 mt-1 leading-relaxed">
                {activeStepData.detail}
              </p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={activeStepData.step === 1}
                onClick={() => handleAdvanceWalkthrough(-1)}
                className="px-3 py-1.5 rounded-lg border border-white/25 text-xs font-medium text-white hover:bg-white/10 disabled:opacity-40 cursor-pointer"
              >
                Prev Step
              </button>
              <button
                type="button"
                disabled={activeStepData.step === WORKED_EXAM_WALKTHROUGH.length}
                onClick={() => handleAdvanceWalkthrough(1)}
                className="px-3.5 py-1.5 rounded-lg bg-sky-500 text-[#071529] text-xs font-semibold hover:bg-sky-400 disabled:opacity-40 cursor-pointer"
              >
                Next Step
              </button>
            </div>
          </div>
        )}

        {/* Two-Zone Sandbox Layout: Diagram (left) + Detail Inspector (right) */}
        <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
          {/* Interactive Layered Diagram */}
          <div className="xl:col-span-7 bg-white border border-slate-200 rounded-2xl p-5 sm:p-6 space-y-3">
            {/* Legend */}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5 pb-3 border-b border-slate-200 text-xs text-slate-600">
              <span className="font-semibold text-[#0B1F3A]">Legend:</span>
              <span>Blue layer = Observe</span>
              <span>Slate layer = Engage</span>
              <span>Green layer = Act</span>
              <span>Arrows = Signal & response flow</span>
            </div>

            {LAYER_META.map((layer, layerIdx) => {
              const services = CLOUD_SERVICE_NODES.filter((s) => s.layer === layer.key);
              const Icon = layer.icon;

              return (
                <div key={layer.key}>
                  <div className={`rounded-xl border p-4 ${layer.bgClass} ${layer.borderClass}`}>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div className="flex items-center gap-2">
                        <Icon className={`w-4 h-4 ${layer.headingClass}`} aria-hidden="true" />
                        <h3 className={`text-sm font-bold tracking-tight ${layer.headingClass}`}>
                          {layer.title}
                        </h3>
                      </div>
                      <span className="text-[11px] text-slate-600 hidden sm:inline">
                        {layer.subtitle}
                      </span>
                    </div>

                    <div
                      className={`grid gap-3 ${
                        services.length === 2 ? 'grid-cols-1 sm:grid-cols-2' : 'grid-cols-1 sm:grid-cols-3'
                      }`}
                    >
                      {services.map((svc) => {
                        const isSelected = svc.id === selectedServiceId;
                        const isHighlighted = isServiceHighlighted(svc.id);
                        const isConnected = isServiceConnected(svc.name);

                        return (
                          <button
                            key={svc.id}
                            type="button"
                            onClick={() => {
                              setSelectedServiceId(svc.id);
                              if (walkthroughStep !== null) {
                                const matchingIdx = WORKED_EXAM_WALKTHROUGH.findIndex(
                                  (w) => w.serviceId === svc.id
                                );
                                if (matchingIdx >= 0) setWalkthroughStep(matchingIdx);
                              }
                            }}
                            aria-pressed={isSelected}
                            className={`text-left rounded-lg p-3.5 border-2 transition-all cursor-pointer ${
                              isSelected
                                ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm'
                                : isConnected
                                ? 'bg-white text-[#0B1F3A] border-sky-500 border-dashed hover:border-solid'
                                : isHighlighted
                                ? 'bg-white text-[#0B1F3A] border-sky-500 hover:border-[#0B1F3A]'
                                : 'bg-white/90 text-slate-800 border-slate-200 hover:border-sky-400'
                            }`}
                          >
                            <div className="flex items-baseline justify-between gap-2">
                              <span className="font-bold text-sm leading-snug">{svc.name}</span>
                              {isConnected && (
                                <span className="text-[10px] font-medium text-sky-700 shrink-0">
                                  Connected
                                </span>
                              )}
                            </div>
                            <div
                              className={`text-[11px] mt-1 leading-snug ${
                                isSelected ? 'text-slate-300' : 'text-slate-600'
                              }`}
                            >
                              {svc.subtitle}
                            </div>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {layerIdx < LAYER_META.length - 1 && (
                    <div className="flex items-center justify-center py-2 text-slate-500 gap-2 text-xs font-medium">
                      <ArrowDown className={`w-4 h-4 ${highlightWorkflow ? 'text-sky-600' : 'text-slate-400'}`} aria-hidden="true" />
                      <span>
                        {layerIdx === 0
                          ? 'Telemetry, alerts, and exported logs flow to Engage'
                          : 'Diagnosed context and triggers flow to Act'}
                      </span>
                      <ArrowDown className={`w-4 h-4 ${highlightWorkflow ? 'text-sky-600' : 'text-slate-400'}`} aria-hidden="true" />
                    </div>
                  )}
                </div>
              );
            })}

            {/* Return Loop Arrow */}
            <div className="pt-2 flex items-center justify-center gap-2 text-xs text-slate-600 border-t border-dashed border-slate-300">
              <RefreshCw
                className={`w-3.5 h-3.5 ${highlightWorkflow ? 'text-sky-700' : 'text-slate-500'}`}
                aria-hidden="true"
              />
              <span>
                Verification feedback: <strong>Cloud Monitoring</strong> checks recovery after <strong>Act</strong> completes.
              </span>
            </div>
          </div>

          {/* Service Detail Information Panel */}
          <aside
            aria-label="Selected service details"
            className="xl:col-span-5 bg-white border border-slate-200 rounded-2xl p-6 space-y-5"
          >
            <div className="pb-4 border-b border-slate-200">
              <p className="text-xs font-mono font-semibold text-sky-700">
                {selectedService.layer.toUpperCase()} Layer · Real Google Cloud Service
              </p>
              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-0.5">
                {selectedService.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{selectedService.subtitle}</p>
            </div>

            <div className="space-y-4 text-sm">
              <div>
                <h4 className="font-bold text-[#0B1F3A] mb-1">Simple Definition</h4>
                <p className="text-slate-700 leading-relaxed">{selectedService.definition}</p>
              </div>

              <div>
                <h4 className="font-bold text-[#0B1F3A] mb-1">Role in AIOps Cycle</h4>
                <p className="text-slate-700 leading-relaxed">{selectedService.aiopsRole}</p>
              </div>

              <div>
                <h4 className="font-bold text-[#0B1F3A] mb-1.5">Connects With</h4>
                <div className="flex flex-wrap gap-x-2 gap-y-1 text-xs text-slate-700">
                  {selectedService.relationships.map((rel, i) => (
                    <span key={rel}>
                      {i > 0 && <span className="text-slate-400 mr-2" aria-hidden="true">·</span>}
                      {rel}
                    </span>
                  ))}
                </div>
              </div>

              <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
                <h4 className="text-xs font-semibold text-[#0B1F3A] mb-1">
                  Examination Portal Example
                </h4>
                <p className="text-slate-700 leading-relaxed">{selectedService.practicalExample}</p>
              </div>

              <div className="rounded-lg bg-amber-50/60 border border-amber-200/80 p-3.5">
                <h4 className="text-xs font-semibold text-amber-900 mb-1">
                  School-Management Analogy (Conceptual)
                </h4>
                <p className="text-slate-700 leading-relaxed">{selectedService.schoolAnalogy}</p>
              </div>

              {selectedService.importantClarification && (
                <div className="rounded-lg bg-sky-50 border border-sky-200 p-3.5 flex items-start gap-2.5">
                  <Info className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
                  <p className="text-xs text-slate-700 leading-relaxed">
                    <strong className="text-[#0B1F3A]">Important Distinction: </strong>
                    {selectedService.importantClarification}
                  </p>
                </div>
              )}
            </div>

            <div className="pt-3 border-t border-slate-100">
              <a
                href={selectedService.officialUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-xs sm:text-sm font-medium hover:bg-[#132B4E] transition-colors"
              >
                <span>Open Official {selectedService.officialLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
              </a>
            </div>
          </aside>
        </div>
      </section>

      {/* Important Technical Clarifications */}
      <section>
        <SectionHeading
          title="Key Technical Distinctions to Remember"
          description="Clear boundaries prevent common misconceptions when designing cloud operations architectures."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {[
            {
              title: 'Logs vs Metrics vs Traces',
              body: 'Logs explain specific events and errors; metrics track numeric trends over time; traces show how one request moves across services.',
            },
            {
              title: 'BigQuery Is Not an AI Model',
              body: 'BigQuery is a serverless enterprise data warehouse built for large-scale SQL analytics and historical reporting — optional depending on data volume.',
            },
            {
              title: 'Gemini vs Custom Machine Learning',
              body: 'Gemini models offer broad natural-language reasoning and summarisation; custom ML models are trained for narrower statistical predictions such as forecasting.',
            },
            {
              title: 'Cloud Run vs Cloud Run functions',
              body: 'Cloud Run runs containerised applications and APIs; Cloud Run functions (previously Cloud Functions) focus on compact event-triggered code actions.',
            },
          ].map((note) => (
            <div key={note.title} className="bg-white border border-slate-200 rounded-xl p-5">
              <h3 className="text-base font-bold text-[#0B1F3A]">{note.title}</h3>
              <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">{note.body}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Guided Diagnostic Activity */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
        <p className="text-xs font-mono font-semibold text-sky-700 mb-1.5">
          Guided Selection Activity
        </p>
        <h2 className="text-xl font-bold text-[#0B1F3A]">
          Which Services Would You Combine?
        </h2>
        <p className="mt-2 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-3xl">
          {ARCHITECTURE_GUIDED_ACTIVITY.question}
        </p>

        <div className="mt-5 grid grid-cols-2 sm:grid-cols-4 gap-3">
          {CLOUD_SERVICE_NODES.map((svc) => {
            const isPicked = pickedIds.includes(svc.id);
            return (
              <button
                key={svc.id}
                type="button"
                aria-pressed={isPicked}
                onClick={() => toggleActivityService(svc.id)}
                className={`text-left rounded-xl p-3.5 border text-sm font-medium transition-colors cursor-pointer ${
                  isPicked
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                    : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-500'
                }`}
              >
                <div className="font-semibold leading-snug">{svc.name}</div>
                <div
                  className={`text-[11px] mt-0.5 ${
                    isPicked ? 'text-sky-300' : 'text-slate-500'
                  }`}
                >
                  {svc.layer.toUpperCase()}
                </div>
              </button>
            );
          })}
        </div>

        <div className="mt-5 flex flex-wrap items-center gap-3">
          <button
            type="button"
            disabled={pickedIds.length === 0}
            onClick={() => setActivityChecked(true)}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4E] disabled:opacity-40 cursor-pointer"
          >
            <span>Check My Selection</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => {
              setPickedIds([]);
              setActivityChecked(false);
            }}
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Clear
          </button>
        </div>

        {activityChecked && (
          <div className="mt-5 pt-5 border-t border-slate-200 space-y-4 animate-soft-enter">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 rounded-xl bg-sky-50/70 border border-sky-200 p-4">
              <div className="flex items-start gap-2.5 text-sm text-[#0B1F3A]">
                <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                <p className="leading-relaxed">
                  <strong>Recommended core pipeline:</strong> Cloud Monitoring, Cloud Logging, Cloud Trace, Gemini &amp; AI/ML, and Workflows. BigQuery, Cloud Run, and Cloud Run functions extend historical scale or event automation.
                </p>
              </div>
              <span className="font-mono text-xs font-semibold text-[#0B1F3A] tabular-nums whitespace-nowrap shrink-0">
                Core match: {coreRecommendedCount} / {ARCHITECTURE_GUIDED_ACTIVITY.recommendedIds.length}
              </span>
            </div>

            {missingRecommended.length > 0 && (
              <p className="text-xs text-amber-900 bg-amber-50 border border-amber-200 rounded-lg px-3.5 py-2.5">
                <strong>Consider also adding:</strong>{' '}
                {missingRecommended.map((s) => s.name).join(', ')}.
              </p>
            )}

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs text-slate-700">
              {pickedIds.map((id) => {
                const svc = CLOUD_SERVICE_NODES.find((n) => n.id === id);
                if (!svc) return null;
                return (
                  <div key={id} className="rounded-lg bg-slate-50 border border-slate-200 p-3">
                    <strong className="text-[#0B1F3A]">{svc.name}: </strong>
                    {ARCHITECTURE_GUIDED_ACTIVITY.feedbackByService[id]}
                  </div>
                );
              })}
            </div>
          </div>
        )}
      </section>

      <ModuleFooterNav
        prevId="gemini-assist"
        nextId="simulation"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
