import { useState } from 'react';
import { CheckCircle2, ChevronDown, ChevronUp } from 'lucide-react';
import { BENEFITS_AND_USE_CASES } from '../data/modulesData';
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

const SCENARIO_MATCH = {
  prompt:
    'A university notices its staging servers stay powered on all weekend with nearly zero requests, driving unnecessary cloud bills. Which use case directly targets this opportunity?',
  options: [
    {
      id: 'security',
      label: 'Security Operations',
      feedback: 'Security operations targets suspicious access or threats, whereas idle weekend compute is a cost and sizing opportunity.',
    },
    {
      id: 'optimisation',
      label: 'Resource Optimisation & Cost Efficiency',
      feedback: 'Correct! Analysing historical utilisation spots idle environments and safely right-sizes resources after team review.',
    },
    {
      id: 'root-cause',
      label: 'Root Cause Analysis',
      feedback: 'Root cause analysis investigates active failures or outages rather than idle non-production spending.',
    },
  ],
  correctId: 'optimisation',
};

export function Module5Benefits({
  isCompleted,
  onToggleComplete,
  onNavigate,
}: ModuleProps) {
  const [filter, setFilter] = useState<'all' | 'benefit' | 'use-case'>('all');
  const [expandedIds, setExpandedIds] = useState<string[]>(['business-agility']);
  const [scenarioAnswer, setScenarioAnswer] = useState<string | null>(null);

  const visibleItems =
    filter === 'all'
      ? BENEFITS_AND_USE_CASES
      : BENEFITS_AND_USE_CASES.filter((item) => item.category === filter);

  const allVisibleExpanded =
    visibleItems.length > 0 && visibleItems.every((item) => expandedIds.includes(item.id));

  const toggleExpandAll = () => {
    if (allVisibleExpanded) {
      setExpandedIds((prev) =>
        prev.filter((id) => !visibleItems.some((item) => item.id === id))
      );
    } else {
      setExpandedIds((prev) =>
        Array.from(new Set([...prev, ...visibleItems.map((item) => item.id)]))
      );
    }
  };

  const toggleSingleCard = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Module 5 of 10 · Value & Applications"
        title="Benefits and Use Cases"
        subtitle="Explore twelve practical ways organisations apply AIOps — from business agility and cost efficiency to alert prioritisation, security operations, and trend analysis."
        meta={['9 min read', '12 expandable cards', 'Scenario check']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      <section className="space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <SectionHeading
            title="Expandable Benefits & Use-Case Library"
            description="Select any card to inspect a real IT example alongside a simple school-management analogy."
          />

          <div className="flex flex-wrap items-center gap-2.5 shrink-0 self-start">
            <div
              role="tablist"
              aria-label="Filter topics"
              className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg"
            >
              {(
                [
                  { id: 'all', label: 'All (12)' },
                  { id: 'benefit', label: 'Benefits (5)' },
                  { id: 'use-case', label: 'Use Cases (7)' },
                ] as const
              ).map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={filter === tab.id}
                  onClick={() => setFilter(tab.id)}
                  className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                    filter === tab.id
                      ? 'bg-white text-[#0B1F3A] shadow-sm'
                      : 'text-slate-600 hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
            <button
              type="button"
              onClick={toggleExpandAll}
              className="px-3 py-2 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 whitespace-nowrap cursor-pointer"
            >
              {allVisibleExpanded ? 'Collapse All' : 'Expand All'}
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-start">
          {visibleItems.map((item) => {
            const isOpen = expandedIds.includes(item.id);
            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => toggleSingleCard(item.id)}
                  aria-expanded={isOpen}
                  className="w-full text-left p-5 flex items-start justify-between gap-4 hover:bg-slate-50/70 transition-colors cursor-pointer"
                >
                  <div>
                    <p className="text-[11px] font-medium text-sky-700 mb-1">
                      {item.category === 'benefit' ? 'Strategic Benefit' : 'Operational Use Case'}
                    </p>
                    <h3 className="text-base font-bold text-[#0B1F3A]">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600 leading-relaxed">
                      {item.shortSummary}
                    </p>
                  </div>
                  {isOpen ? (
                    <ChevronUp className="w-5 h-5 text-slate-500 shrink-0 mt-1" aria-hidden="true" />
                  ) : (
                    <ChevronDown className="w-5 h-5 text-slate-500 shrink-0 mt-1" aria-hidden="true" />
                  )}
                </button>

                {isOpen && (
                  <div className="px-5 pb-5 pt-2 border-t border-slate-100 space-y-3 text-sm animate-soft-enter">
                    <p className="text-slate-700 leading-relaxed">{item.detail}</p>
                    <div className="rounded-lg bg-slate-50 border border-slate-200 p-3.5">
                      <p className="text-xs font-semibold text-[#0B1F3A] mb-1">
                        IT Environment Example
                      </p>
                      <p className="text-slate-700 leading-relaxed">{item.itExample}</p>
                    </div>
                    <div className="rounded-lg bg-amber-50/60 border border-amber-200/80 p-3.5">
                      <p className="text-xs font-semibold text-amber-900 mb-1">
                        School Analogy (Conceptual)
                      </p>
                      <p className="text-slate-700 leading-relaxed">{item.schoolAnalogy}</p>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Scenario Activity */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-7">
        <p className="text-xs font-mono font-semibold text-sky-700 mb-1.5">
          Apply What You Learned
        </p>
        <h2 className="text-xl font-bold text-[#0B1F3A]">Short Scenario Check</h2>
        <p className="mt-2 text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-3xl">
          {SCENARIO_MATCH.prompt}
        </p>

        <div className="mt-5 grid grid-cols-1 md:grid-cols-3 gap-3">
          {SCENARIO_MATCH.options.map((opt) => {
            const selected = scenarioAnswer === opt.id;
            const correct = opt.id === SCENARIO_MATCH.correctId;
            return (
              <button
                key={opt.id}
                type="button"
                aria-pressed={selected}
                onClick={() => setScenarioAnswer(opt.id)}
                className={`text-left p-4 rounded-xl border text-sm font-medium transition-colors cursor-pointer ${
                  selected
                    ? correct
                      ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
                      : 'bg-amber-50 border-amber-400 text-amber-950'
                    : 'bg-slate-50 border-slate-200 text-slate-800 hover:border-sky-500'
                }`}
              >
                {opt.label}
              </button>
            );
          })}
        </div>

        {scenarioAnswer && (
          <div className="mt-4 pt-4 border-t border-slate-100 flex items-start gap-2.5 text-sm text-slate-700">
            <CheckCircle2
              className={`w-4 h-4 shrink-0 mt-0.5 ${
                scenarioAnswer === SCENARIO_MATCH.correctId
                  ? 'text-emerald-700'
                  : 'text-amber-700'
              }`}
              aria-hidden="true"
            />
            <p className="leading-relaxed">
              {SCENARIO_MATCH.options.find((o) => o.id === scenarioAnswer)?.feedback}
            </p>
          </div>
        )}
      </section>

      <ModuleFooterNav
        prevId="types"
        nextId="implementation"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
