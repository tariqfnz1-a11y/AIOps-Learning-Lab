import React, { useState } from 'react';
import { ArrowRight, Eye, RefreshCw, SearchCheck, Zap } from 'lucide-react';
import { THREE_STAGES } from '../data/modulesData';
import { NavRouteId, StageKey } from '../types/aiops';
import {
  ModuleFooterNav,
  PageHeader,
  SectionHeading,
} from '../components/shared/ModuleChrome';

interface Module2Props {
  initialStage?: StageKey;
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (route: NavRouteId) => void;
}

const STAGE_ICONS: Record<StageKey, React.ComponentType<{ className?: string }>> = {
  observe: Eye,
  engage: SearchCheck,
  act: Zap,
};

export function Module2HowItWorks({
  initialStage = 'observe',
  isCompleted,
  onToggleComplete,
  onNavigate,
}: Module2Props) {
  const [selectedKey, setSelectedKey] = useState<StageKey>(initialStage);
  const current = THREE_STAGES.find((s) => s.key === selectedKey) ?? THREE_STAGES[0];

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Module 2 of 10 · Core Lifecycle"
        title="How AIOps Works"
        subtitle="Explore the continuous Observe → Engage → Act cycle. Click any stage in the diagram below to inspect its purpose, inputs, real IT example, school analogy, and expected outcome."
        meta={['7 min read', 'Interactive three-stage diagram']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      {/* Interactive Three-Stage Lifecycle Diagram */}
      <section aria-labelledby="cycle-diagram-title">
        <SectionHeading
          title="Interactive Observe → Engage → Act Diagram"
          description="Select a stage to load its explanation. Notice the verification feedback arrow returning from Act back to Observe."
        />

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="flex flex-col md:flex-row items-stretch md:items-center justify-between gap-4">
            {THREE_STAGES.map((stage, idx) => {
              const Icon = STAGE_ICONS[stage.key];
              const isSelected = stage.key === selectedKey;

              return (
                <React.Fragment key={stage.key}>
                  <button
                    type="button"
                    onClick={() => setSelectedKey(stage.key)}
                    aria-pressed={isSelected}
                    className={`flex-1 text-left rounded-xl p-5 border-2 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm'
                        : 'bg-slate-50 text-[#0B1F3A] border-slate-200 hover:border-sky-500'
                    }`}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <span
                        className={`text-xs font-mono font-semibold tabular-nums ${
                          isSelected ? 'text-sky-300' : 'text-sky-700'
                        }`}
                      >
                        Stage {stage.order}
                      </span>
                      <Icon
                        className={`w-5 h-5 ${isSelected ? 'text-sky-300' : 'text-slate-600'}`}
                        aria-hidden="true"
                      />
                    </div>
                    <h3 className="text-xl font-bold tracking-tight">
                      {stage.title.toUpperCase()}
                    </h3>
                    <p
                      className={`mt-1.5 text-sm leading-relaxed ${
                        isSelected ? 'text-slate-200' : 'text-slate-600'
                      }`}
                    >
                      {stage.tagline}
                    </p>
                  </button>

                  {idx < THREE_STAGES.length - 1 && (
                    <div className="flex items-center justify-center shrink-0">
                      <ArrowRight
                        className="w-6 h-6 text-sky-700 rotate-90 md:rotate-0"
                        aria-hidden="true"
                      />
                    </div>
                  )}
                </React.Fragment>
              );
            })}
          </div>

          {/* Feedback Loop Indicator with SVG Return Path */}
          <div className="mt-4 hidden md:block px-12" aria-hidden="true">
            <svg viewBox="0 0 800 54" className="w-full h-12 text-sky-700 overflow-visible">
              <defs>
                <marker
                  id="feedbackArrowHead"
                  markerWidth="8"
                  markerHeight="8"
                  refX="4"
                  refY="4"
                  orient="auto"
                >
                  <path d="M0,0 L8,4 L0,8 Z" fill="currentColor" />
                </marker>
              </defs>
              <path
                d="M 710 6 L 710 26 Q 710 42 694 42 L 106 42 Q 90 42 90 26 L 90 10"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeDasharray="6 4"
                markerEnd="url(#feedbackArrowHead)"
                className="animate-dash-flow"
              />
              <rect x="276" y="30" width="248" height="22" rx="6" fill="#f8fafc" />
              <text
                x="400"
                y="45"
                textAnchor="middle"
                className="fill-slate-700 text-[11px] font-medium"
                style={{ fontFamily: 'var(--font-sans)' }}
              >
                Verification loop back to Observe
              </text>
            </svg>
          </div>
          <div className="mt-4 pt-3.5 border-t border-dashed border-slate-300 flex items-center justify-center gap-2 text-xs font-medium text-slate-600 md:mt-1 md:pt-0 md:border-t-0">
            <RefreshCw className="w-3.5 h-3.5 text-sky-700 shrink-0" aria-hidden="true" />
            <span>
              Continuous Feedback Loop: After <strong>Act</strong>, new signals return to <strong>Observe</strong> to verify recovery and refine future insights.
            </span>
          </div>
        </div>

        {/* Selected Stage Details Panel */}
        <div
          key={current.key}
          className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 animate-soft-enter"
        >
          <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
            <div>
              <p className="text-xs font-mono font-semibold text-sky-700">
                Stage {current.order} of 3
              </p>
              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-0.5">
                {current.title}: {current.tagline}
              </h3>
            </div>
            <p className="text-sm text-slate-500 italic max-w-sm">
              “{current.guidingQuestion}”
            </p>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-1">Definition</h4>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {current.definition}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-1">Purpose</h4>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {current.purpose}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-2">
                  Key Signals / Components
                </h4>
                <ul className="space-y-2 text-sm text-slate-700">
                  {current.inputs.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <span className="mt-2 w-1.5 h-1.5 rounded-full bg-sky-600 shrink-0" aria-hidden="true" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <h4 className="text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Real IT Example
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {current.realITExample}
                </p>
              </div>

              <div className="rounded-xl bg-amber-50/60 border border-amber-200/80 p-4">
                <h4 className="text-xs font-semibold text-amber-900 mb-1.5">
                  School-Management Analogy (Conceptual)
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {current.schoolAnalogy}
                </p>
              </div>

              <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-4">
                <h4 className="text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Example Possible Outcome
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {current.possibleOutcome}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Telemetry Primer */}
      <section>
        <SectionHeading
          title="Three Essential Telemetry Signals Explained"
          description="Logs, metrics, and traces complement each other. Relying on only one leaves blind spots."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            {
              name: 'Logs',
              answers: 'What exact event or error occurred?',
              format: 'Timestamped structured or plain-text records',
              example: 'ERROR 09:14:09Z database connection pool full (50/50)',
            },
            {
              name: 'Metrics',
              answers: 'How much, how fast, or how healthy over time?',
              format: 'Compact numerical time-series measurements',
              example: 'CPU: 88% · p95 latency: 4,820 ms · Error rate: 7.4%',
            },
            {
              name: 'Traces',
              answers: 'Where did time get spent inside one user request?',
              format: 'Connected parent-child timing spans across services',
              example: 'Gateway (20ms) → Auth (110ms) → Submit API (4,120ms)',
            },
          ].map((sig) => (
            <div key={sig.name} className="bg-white border border-slate-200 rounded-xl p-5 flex flex-col justify-between">
              <div>
                <h3 className="text-lg font-bold text-[#0B1F3A]">{sig.name}</h3>
                <p className="mt-1 text-sm font-medium text-sky-800">{sig.answers}</p>
                <p className="mt-2 text-xs text-slate-500">{sig.format}</p>
              </div>
              <pre className="mt-4 p-3 rounded-lg bg-slate-900 text-sky-200 text-xs font-mono whitespace-pre-wrap break-words leading-relaxed">
                {sig.example}
              </pre>
            </div>
          ))}
        </div>
      </section>

      <ModuleFooterNav
        prevId="fundamentals"
        nextId="maturity"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
