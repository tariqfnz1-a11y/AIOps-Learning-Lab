import { useState } from 'react';
import {
  DEVOPS_VS_AIOPS,
  FUNDAMENTAL_CONCEPTS,
  TRADITIONAL_VS_AIOPS_ROWS,
} from '../data/modulesData';
import { NavRouteId } from '../types/aiops';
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

export function Module1Fundamentals({
  isCompleted,
  onToggleComplete,
  onNavigate,
}: ModuleProps) {
  const [viewMode, setViewMode] = useState<'both' | 'it' | 'analogy'>('both');

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Module 1 of 10 · Core Foundations"
        title="AIOps Fundamentals"
        subtitle="Understand what Artificial Intelligence for IT Operations means, why growing cloud environments require it, and how it complements traditional IT and DevOps practices."
        meta={['8 min read', 'Includes school analogies', 'Fact vs analogy separated']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      <ContentNotice
        kind="analogy"
        text="Every major idea below includes a school-management analogy to build intuition, placed side by side with how real IT systems actually behave. Analogies simplify concepts — they are never literal descriptions of cloud software."
      />

      {/* Lens Switch */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <SectionHeading
            title="Core Concepts"
            description="Switch perspectives to focus on real IT operations, school analogies, or both side by side."
          />
          <div
            role="tablist"
            aria-label="Concept explanation lens"
            className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg shrink-0 self-start"
          >
            {(
              [
                { id: 'both', label: 'Side by Side' },
                { id: 'it', label: 'Real IT Only' },
                { id: 'analogy', label: 'Analogy Only' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                role="tab"
                type="button"
                aria-selected={viewMode === tab.id}
                onClick={() => setViewMode(tab.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                  viewMode === tab.id
                    ? 'bg-white text-[#0B1F3A] shadow-sm'
                    : 'text-slate-600 hover:text-[#0B1F3A]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {FUNDAMENTAL_CONCEPTS.map((concept, idx) => (
            <article
              key={concept.id}
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7"
            >
              <div className="flex items-baseline gap-2.5">
                <span className="text-sm font-mono font-semibold text-sky-700 tabular-nums">
                  0{idx + 1}.
                </span>
                <h3 className="text-lg sm:text-xl font-bold text-[#0B1F3A]">
                  {concept.title}
                </h3>
              </div>
              <p className="mt-2.5 text-[15px] text-slate-700 leading-relaxed max-w-3xl">
                {concept.definition}
              </p>

              <div
                className={`mt-5 grid gap-5 ${
                  viewMode === 'both' ? 'grid-cols-1 md:grid-cols-2' : 'grid-cols-1'
                }`}
              >
                {(viewMode === 'both' || viewMode === 'analogy') && (
                  <div className="rounded-lg bg-amber-50/60 border border-amber-200/80 p-4">
                    <p className="text-xs font-semibold text-amber-900 mb-1.5">
                      School-Management Analogy (Conceptual)
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {concept.schoolAnalogy}
                    </p>
                  </div>
                )}

                {(viewMode === 'both' || viewMode === 'it') && (
                  <div className="rounded-lg bg-slate-50 border border-slate-200 p-4">
                    <p className="text-xs font-semibold text-[#0B1F3A] mb-1.5">
                      Actual IT Implementation
                    </p>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {concept.realITReality}
                    </p>
                  </div>
                )}
              </div>

              <p className="mt-4 pt-3 border-t border-slate-100 text-sm text-slate-600">
                <strong className="font-semibold text-[#0B1F3A]">Key takeaway:</strong>{' '}
                {concept.keyTakeaway}
              </p>
            </article>
          ))}
        </div>
      </section>

      {/* Traditional IT vs AIOps */}
      <section>
        <SectionHeading
          title="Traditional IT Operations vs AIOps"
          description="AIOps does not discard monitoring basics; it builds intelligence and correlation on top of them."
        />
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#0B1F3A] text-white text-xs font-semibold">
                <th className="py-3.5 px-5 w-1/4">Dimension</th>
                <th className="py-3.5 px-5 w-[37.5%]">Traditional IT Operations</th>
                <th className="py-3.5 px-5 w-[37.5%]">AIOps-Enhanced Operations</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {TRADITIONAL_VS_AIOPS_ROWS.map((row) => (
                <tr key={row.dimension} className="align-top">
                  <td className="py-3.5 px-5 font-semibold text-[#0B1F3A]">
                    {row.dimension}
                  </td>
                  <td className="py-3.5 px-5 text-slate-600 leading-relaxed">
                    {row.traditional}
                  </td>
                  <td className="py-3.5 px-5 text-slate-800 bg-sky-50/40 leading-relaxed">
                    {row.aiops}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* AIOps vs DevOps */}
      <section>
        <SectionHeading
          title="AIOps vs DevOps"
          description="These two disciplines work together rather than competing. DevOps establishes delivery velocity and shared ownership; AIOps brings intelligent analysis to operational signals."
        />
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-slate-100 text-[#0B1F3A] text-xs font-semibold border-b border-slate-200">
                <th className="py-3.5 px-5 w-1/4">Aspect</th>
                <th className="py-3.5 px-5 w-[37.5%]">DevOps</th>
                <th className="py-3.5 px-5 w-[37.5%]">AIOps</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {DEVOPS_VS_AIOPS.map((row) => (
                <tr key={row.aspect} className="align-top">
                  <td className="py-3.5 px-5 font-semibold text-[#0B1F3A]">
                    {row.aspect}
                  </td>
                  <td className="py-3.5 px-5 text-slate-700 leading-relaxed">{row.devops}</td>
                  <td className="py-3.5 px-5 text-slate-700 leading-relaxed">{row.aiops}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ModuleFooterNav
        prevId="home"
        nextId="how-it-works"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
