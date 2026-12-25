import { useState } from 'react';
import { CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { TYPES_COMPARISON_ROWS, TYPES_QUIZ_SCENARIOS } from '../data/modulesData';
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

export function Module4Types({
  isCompleted,
  onToggleComplete,
  onNavigate,
}: ModuleProps) {
  const [selections, setSelections] = useState<
    Record<string, 'domain-centric' | 'domain-agnostic'>
  >({});

  const answeredCount = Object.keys(selections).length;
  const correctCount = TYPES_QUIZ_SCENARIOS.filter(
    (s) => selections[s.id] === s.correctType
  ).length;

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Module 4 of 10 · Architecture Choices"
        title="Types of AIOps"
        subtitle="Compare domain-centric and domain-agnostic AIOps approaches, see where each excels, and practise classifying realistic IT scenarios."
        meta={['6 min read', 'Comparison table', 'Interactive sorting activity']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      {/* Two Core Types Overview */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <article className="bg-white border border-slate-200 rounded-2xl p-6">
          <p className="text-xs font-mono font-semibold text-sky-700 mb-1.5">
            Approach 01
          </p>
          <h2 className="text-2xl font-bold text-[#0B1F3A]">Domain-Centric AIOps</h2>
          <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            Built directly into a specific technology layer — such as networking, databases, storage, or application performance monitoring (APM). Because it deeply understands one domain’s signals, it can diagnose specialist issues quickly with minimal setup.
          </p>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            <strong>Best suited when:</strong> A specialist team wants deep intelligence inside a focused tool they already manage daily.
          </p>
        </article>

        <article className="bg-white border border-slate-200 rounded-2xl p-6">
          <p className="text-xs font-mono font-semibold text-sky-700 mb-1.5">
            Approach 02
          </p>
          <h2 className="text-2xl font-bold text-[#0B1F3A]">Domain-Agnostic AIOps</h2>
          <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
            Designed to ingest, normalise, and correlate events from <em>many</em> separate tools, clouds, and infrastructure layers. It connects the dots across silos so teams spot how a change in one system triggered symptoms elsewhere.
          </p>
          <p className="mt-3 text-sm text-slate-600 leading-relaxed">
            <strong>Best suited when:</strong> Organisations operate complex multi-service or hybrid environments requiring unified incident correlation.
          </p>
        </article>
      </section>

      {/* Comparison Table */}
      <section>
        <SectionHeading
          title="Side-by-Side Comparison"
          description="Many mature organisations combine both: specialist domain-centric tools feed enriched signals into a domain-agnostic correlation layer."
        />
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#0B1F3A] text-white text-xs font-semibold">
                <th className="py-3.5 px-5 w-1/4">Dimension</th>
                <th className="py-3.5 px-5 w-[37.5%]">Domain-Centric AIOps</th>
                <th className="py-3.5 px-5 w-[37.5%]">Domain-Agnostic AIOps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {TYPES_COMPARISON_ROWS.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <td className="py-3.5 px-5 font-semibold text-[#0B1F3A]">
                    {row.dimension}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 leading-relaxed">
                    {row.domainCentric}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 bg-sky-50/35 leading-relaxed">
                    {row.domainAgnostic}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Interactive Classification Activity */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3 mb-5">
          <div>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
              Quick Comparison Activity
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              Classify each scenario as <strong>Domain-centric</strong> or <strong>Domain-agnostic</strong> to see immediate feedback.
            </p>
          </div>
          {answeredCount > 0 && (
            <div className="flex items-center gap-3 shrink-0">
              <span className="text-sm font-mono tabular-nums font-medium text-[#0B1F3A]">
                Score: {correctCount}/{TYPES_QUIZ_SCENARIOS.length}
              </span>
              <button
                type="button"
                onClick={() => setSelections({})}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Reset</span>
              </button>
            </div>
          )}
        </div>

        <div className="space-y-4">
          {TYPES_QUIZ_SCENARIOS.map((item, idx) => {
            const chosen = selections[item.id];
            const isCorrect = chosen === item.correctType;

            return (
              <div
                key={item.id}
                className="bg-white border border-slate-200 rounded-xl p-5"
              >
                <p className="text-xs font-mono text-slate-500 mb-1.5">
                  Scenario {idx + 1} of {TYPES_QUIZ_SCENARIOS.length}
                </p>
                <p className="text-sm sm:text-[15px] text-slate-800 leading-relaxed font-medium">
                  {item.scenario}
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-2.5">
                  {(
                    [
                      { key: 'domain-centric', label: 'Domain-Centric' },
                      { key: 'domain-agnostic', label: 'Domain-Agnostic' },
                    ] as const
                  ).map((btn) => {
                    const active = chosen === btn.key;
                    return (
                      <button
                        key={btn.key}
                        type="button"
                        aria-pressed={active}
                        onClick={() =>
                          setSelections((prev) => ({ ...prev, [item.id]: btn.key }))
                        }
                        className={`px-4 py-2 text-sm font-medium rounded-lg border transition-colors cursor-pointer ${
                          active
                            ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                            : 'bg-slate-50 text-slate-700 border-slate-300 hover:border-sky-500 hover:text-[#0B1F3A]'
                        }`}
                      >
                        {btn.label}
                      </button>
                    );
                  })}
                </div>

                {chosen && (
                  <div
                    className={`mt-4 rounded-lg border px-4 py-3 text-sm leading-relaxed flex items-start gap-2.5 ${
                      isCorrect
                        ? 'bg-emerald-50 border-emerald-200 text-emerald-950'
                        : 'bg-amber-50 border-amber-200 text-amber-950'
                    }`}
                  >
                    {isCorrect ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0 mt-0.5" aria-hidden="true" />
                    ) : (
                      <XCircle className="w-4 h-4 text-amber-700 shrink-0 mt-0.5" aria-hidden="true" />
                    )}
                    <div>
                      <strong className="font-semibold">
                        {isCorrect ? 'Correct: ' : 'Not quite: '}
                      </strong>
                      {item.explanation}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <ModuleFooterNav
        prevId="maturity"
        nextId="benefits"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
