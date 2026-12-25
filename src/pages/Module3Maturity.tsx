import { useState } from 'react';
import { ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { MATURITY_LEVELS } from '../data/modulesData';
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

export function Module3Maturity({
  isCompleted,
  onToggleComplete,
  onNavigate,
}: ModuleProps) {
  const [activeLevel, setActiveLevel] = useState<number>(1);
  const current =
    MATURITY_LEVELS.find((lvl) => lvl.level === activeLevel) ?? MATURITY_LEVELS[0];

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Module 3 of 10 · Organisational Progression"
        title="Five AIOps Maturity Levels"
        subtitle="Most organisations do not jump straight to automated self-healing. Select any step on the maturity staircase to understand current capabilities, remaining hurdles, and how to progress."
        meta={['8 min read', 'Interactive 5-stage staircase']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      {/* Interactive Staircase Progression */}
      <section>
        <SectionHeading
          title="Interactive Maturity Staircase"
          description="Click any level from 1 (Reactive) to 5 (Automated) to inspect realistic capabilities and trade-offs."
        />

        <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
          <div className="grid grid-cols-1 sm:grid-cols-5 gap-3 items-end min-h-[210px]">
            {MATURITY_LEVELS.map((lvl) => {
              const isSelected = lvl.level === activeLevel;
              const isReached = lvl.level <= activeLevel;
              const heightClasses = [
                'sm:h-[88px]',
                'sm:h-[118px]',
                'sm:h-[148px]',
                'sm:h-[178px]',
                'sm:h-[208px]',
              ][lvl.level - 1];

              return (
                <button
                  key={lvl.level}
                  type="button"
                  onClick={() => setActiveLevel(lvl.level)}
                  aria-pressed={isSelected}
                  className={`w-full rounded-xl p-4 text-left flex flex-col justify-between transition-all cursor-pointer border ${heightClasses} ${
                    isSelected
                      ? 'bg-[#0B1F3A] text-white border-[#0B1F3A] shadow-sm'
                      : isReached
                      ? 'bg-sky-50 text-[#0B1F3A] border-sky-200 hover:border-sky-500'
                      : 'bg-slate-50 text-slate-700 border-slate-200 hover:border-sky-400'
                  }`}
                >
                  <span
                    className={`text-xs font-mono font-semibold tabular-nums ${
                      isSelected ? 'text-sky-300' : 'text-sky-700'
                    }`}
                  >
                    Level {lvl.level}
                  </span>
                  <div className="mt-2">
                    <div className="font-bold text-base leading-tight">{lvl.name}</div>
                    <div
                      className={`text-[11px] mt-1 leading-snug hidden lg:block ${
                        isSelected ? 'text-slate-300' : 'text-slate-500'
                      }`}
                    >
                      {lvl.tagline}
                    </div>
                  </div>
                </button>
              );
            })}
          </div>

          <div className="mt-6 flex items-center justify-between text-xs text-slate-500 pt-4 border-t border-slate-100">
            <span>More manual & reactive</span>
            <span className="font-medium text-[#0B1F3A]">
              Selected: Level {current.level} · {current.name}
            </span>
            <span>More proactive & governed</span>
          </div>
        </div>

        {/* Detail Card */}
        <div
          key={current.level}
          className="mt-6 bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 animate-soft-enter"
        >
          <div className="pb-5 border-b border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-mono font-semibold text-sky-700">
                Stage {current.level} of 5
              </p>
              <h3 className="text-2xl font-bold text-[#0B1F3A] mt-0.5">
                {current.name}
              </h3>
              <p className="text-sm text-slate-600 mt-1">{current.tagline}</p>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={current.level === 1}
                onClick={() => setActiveLevel((l) => Math.max(1, l - 1))}
                className="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Previous Level
              </button>
              <button
                type="button"
                disabled={current.level === 5}
                onClick={() => setActiveLevel((l) => Math.min(5, l + 1))}
                className="px-3 py-1.5 text-xs font-medium rounded-lg bg-[#0B1F3A] text-white hover:bg-[#132B4E] disabled:opacity-40 disabled:cursor-not-allowed cursor-pointer"
              >
                Next Level
              </button>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <h4 className="text-sm font-bold text-[#0B1F3A] mb-3 flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
                <span>What the Organisation Can Do</span>
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {current.canDo.map((point) => (
                  <li key={point} className="pb-2 border-b border-slate-100 last:border-b-0">
                    {point}
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-sm font-bold text-[#0B1F3A] mb-3 flex items-center gap-2">
                <AlertCircle className="w-4 h-4 text-amber-700" aria-hidden="true" />
                <span>What Remains Difficult</span>
              </h4>
              <ul className="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                {current.stillDifficult.map((point) => (
                  <li key={point} className="pb-2 border-b border-slate-100 last:border-b-0">
                    {point}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-5">
            <div className="rounded-xl bg-sky-50/70 border border-sky-200 p-4">
              <h4 className="text-xs font-semibold text-[#0B1F3A] mb-1.5 flex items-center gap-1.5">
                <ArrowRight className="w-3.5 h-3.5 text-sky-700" aria-hidden="true" />
                <span>
                  {current.level < 5
                    ? `Improvement Needed to Reach Level ${current.level + 1}`
                    : 'How to Sustain Maturity'}
                </span>
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">{current.nextStep}</p>
            </div>

            <div className="rounded-xl bg-amber-50/60 border border-amber-200/80 p-4">
              <h4 className="text-xs font-semibold text-amber-900 mb-1.5">
                School-Management Analogy (Conceptual)
              </h4>
              <p className="text-sm text-slate-700 leading-relaxed">{current.schoolAnalogy}</p>
            </div>
          </div>
        </div>
      </section>

      <ModuleFooterNav
        prevId="how-it-works"
        nextId="types"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
