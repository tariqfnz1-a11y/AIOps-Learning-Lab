import { useState } from 'react';
import { AlertTriangle, CheckCircle2 } from 'lucide-react';
import { IMPLEMENTATION_STAGES } from '../data/modulesData';
import { NavRouteId } from '../types/aiops';
import {
  ModuleFooterNav,
  PageHeader,
  SectionHeading,
} from '../components/shared/ModuleChrome';

interface ModuleProps {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (route: NavRouteId) => void;
}

export function Module6Implementation({
  isCompleted,
  onToggleComplete,
  onNavigate,
}: ModuleProps) {
  const [activeStage, setActiveStage] = useState<number>(1);
  const current =
    IMPLEMENTATION_STAGES.find((s) => s.stage === activeStage) ??
    IMPLEMENTATION_STAGES[0];

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Module 6 of 10 · Practical Adoption"
        title="Implementing AIOps"
        subtitle="Successful AIOps adoption follows a disciplined seven-stage roadmap. Select any stage below to review why it matters, practical examples, common pitfalls, and good practices."
        meta={['10 min read', 'Interactive 7-stage roadmap']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      <section>
        <SectionHeading
          title="Seven-Stage Implementation Roadmap"
          description="Click any milestone to inspect actionable guidance before moving on to automation."
        />

        {/* Roadmap Selector Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-7 gap-2.5">
          {IMPLEMENTATION_STAGES.map((step) => {
            const isActive = step.stage === activeStage;
            return (
              <button
                key={step.stage}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveStage(step.stage)}
                className={`text-left rounded-xl p-3.5 border transition-all cursor-pointer flex flex-col justify-between ${
                  isActive
                    ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm'
                    : 'bg-white text-slate-800 border-slate-200 hover:border-sky-500'
                }`}
              >
                <span
                  className={`text-xs font-mono font-semibold tabular-nums ${
                    isActive ? 'text-sky-300' : 'text-sky-700'
                  }`}
                >
                  Stage {step.stage}
                </span>
                <span className="mt-2 text-xs font-semibold leading-snug">
                  {step.title}
                </span>
              </button>
            );
          })}
        </div>

        {/* Selected Stage Detail Panel */}
        <div
          key={current.stage}
          className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 animate-soft-enter"
        >
          <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono font-semibold text-sky-700">
                Stage {current.stage} of 7
              </p>
              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-0.5">
                {current.title}
              </h3>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                disabled={current.stage === 1}
                onClick={() => setActiveStage((s) => Math.max(1, s - 1))}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Previous Stage
              </button>
              <button
                type="button"
                disabled={current.stage === 7}
                onClick={() => setActiveStage((s) => Math.min(7, s + 1))}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#0B1F3A] text-white hover:bg-[#132B4E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next Stage
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="space-y-4">
              <div>
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-1">Explanation</h4>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {current.explanation}
                </p>
              </div>
              <div>
                <h4 className="text-sm font-bold text-[#0B1F3A] mb-1">Why It Matters</h4>
                <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">
                  {current.whyItMatters}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              <div className="rounded-xl bg-slate-50 border border-slate-200 p-4">
                <h4 className="text-xs font-semibold text-[#0B1F3A] mb-1.5">
                  Practical IT Example
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {current.practicalITExample}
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
            </div>
          </div>

          <div className="mt-6 pt-6 border-t border-slate-100 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl bg-red-50/60 border border-red-200 p-4 flex items-start gap-3">
              <AlertTriangle className="w-5 h-5 text-red-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="text-xs font-semibold text-red-900 mb-1">
                  Common Implementation Mistake
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {current.commonMistake}
                </p>
              </div>
            </div>
            <div className="rounded-xl bg-emerald-50/60 border border-emerald-200 p-4 flex items-start gap-3">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
              <div>
                <h4 className="text-xs font-semibold text-emerald-900 mb-1">
                  Suggested Good Practice
                </h4>
                <p className="text-sm text-slate-700 leading-relaxed">
                  {current.goodPractice}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <ModuleFooterNav
        prevId="benefits"
        nextId="gemini-assist"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
