import { useState } from 'react';
import { ShieldCheck } from 'lucide-react';
import {
  GEMINI_CAPABILITIES,
  TRADITIONAL_VS_AI_ASSISTED,
  TROUBLESHOOTING_WORKBENCH,
} from '../data/cloudData';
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

export function Module7GeminiAssist({
  isCompleted,
  onToggleComplete,
  onNavigate,
}: ModuleProps) {
  const [activeTab, setActiveTab] = useState<string>('errors');
  const [mttrView, setMttrView] = useState<'compare' | 'manual' | 'assisted'>('compare');
  const currentTab =
    TROUBLESHOOTING_WORKBENCH.tabs.find((t) => t.id === activeTab) ??
    TROUBLESHOOTING_WORKBENCH.tabs[0];

  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Module 7 of 10 · AI-Assisted Cloud Operations"
        title="Gemini Cloud Assist and AIOps"
        subtitle="Learn how Gemini Cloud Assist acts as an AI-assisted collaborator for Google Cloud operations — helping teams reduce MTTR while respecting permissions and human oversight."
        meta={['9 min read', 'Includes simulated troubleshooting activity']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      <ContentNotice
        kind="simulation"
        text="This module uses static educational examples only. It does NOT connect to Google Cloud accounts, call the Gemini API, or perform real cloud troubleshooting."
      />

      {/* Seven Capabilities */}
      <section>
        <SectionHeading
          title="Seven Core Areas of AI-Assisted Operations"
          description="Gemini Cloud Assist supports cloud engineers across design, investigation, and optimisation — it is a collaborator, not an unverified autopilot."
        />
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {GEMINI_CAPABILITIES.map((cap, idx) => (
            <div
              key={cap.id}
              className={`bg-white border border-slate-200 rounded-xl p-5 ${
                idx === 6 ? 'sm:col-span-2 lg:col-span-3 flex flex-col sm:flex-row sm:items-center gap-4 bg-sky-50/40 border-sky-200' : ''
              }`}
            >
              {idx === 6 && (
                <ShieldCheck className="w-7 h-7 text-sky-700 shrink-0" aria-hidden="true" />
              )}
              <div>
                <p className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                  0{idx + 1}
                </p>
                <h3 className="text-base font-bold text-[#0B1F3A] mt-0.5">
                  {cap.title}
                </h3>
                <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* MTTR Explainer */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-7">
            <p className="text-xs font-mono font-semibold text-sky-700 mb-1.5">
              Key Reliability Metric
            </p>
            <h2 className="text-2xl font-bold text-[#0B1F3A]">
              MTTR: Mean Time to Resolution
            </h2>
            <p className="mt-3 text-sm sm:text-[15px] text-slate-700 leading-relaxed">
              <strong>Mean Time to Resolution (MTTR)</strong> measures the average time between detecting an operational problem and restoring normal, verified service. Shorter MTTR reduces student or customer frustration, limits lost productivity, and lowers on-call stress.
            </p>
            <p className="mt-2.5 text-sm text-slate-600 leading-relaxed">
              Note: actual MTTR reductions vary widely depending on data quality, team readiness, and architecture — AI assistance speeds up log exploration and hypothesis generation, not guaranteed instant fixes.
            </p>
          </div>

          <div className="lg:col-span-5 bg-slate-50 border border-slate-200 rounded-xl p-5 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <p className="text-xs font-semibold text-[#0B1F3A]">
                Illustrative Timeline (Not a Benchmark)
              </p>
              <div className="inline-flex p-0.5 bg-slate-200/80 rounded-md text-[11px]">
                {(
                  [
                    { id: 'compare', label: 'Both' },
                    { id: 'manual', label: 'Manual' },
                    { id: 'assisted', label: 'Assisted' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setMttrView(mode.id)}
                    className={`px-2 py-1 rounded font-medium cursor-pointer transition-colors ${
                      mttrView === mode.id
                        ? 'bg-white text-[#0B1F3A] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
            </div>

            {(mttrView === 'compare' || mttrView === 'manual') && (
              <div>
                <div className="flex justify-between text-xs text-slate-700 mb-1.5">
                  <span className="font-medium">Manual search &amp; triage</span>
                  <span className="font-mono tabular-nums text-slate-500">Illustrative: ~100%</span>
                </div>
                <div className="h-6 w-full rounded-lg bg-slate-200 overflow-hidden flex text-[10px] font-mono text-white font-semibold">
                  <div className="h-full bg-slate-600 w-[18%] flex items-center justify-center" title="Detect">Det</div>
                  <div className="h-full bg-amber-600 w-[52%] flex items-center justify-center" title="Investigate">Investigate</div>
                  <div className="h-full bg-[#0B1F3A] w-[20%] flex items-center justify-center" title="Resolve">Fix</div>
                  <div className="h-full bg-emerald-700 w-[10%] flex items-center justify-center" title="Verify">Ver</div>
                </div>
              </div>
            )}

            {(mttrView === 'compare' || mttrView === 'assisted') && (
              <div>
                <div className="flex justify-between text-xs text-slate-700 mb-1.5">
                  <span className="font-medium">With AI-assisted triage</span>
                  <span className="font-mono tabular-nums text-sky-800">Illustrative: ~72%</span>
                </div>
                <div className="h-6 w-full rounded-lg bg-slate-200 overflow-hidden flex text-[10px] font-mono text-white font-semibold">
                  <div className="h-full bg-slate-600 w-[18%] flex items-center justify-center" title="Detect">Det</div>
                  <div className="h-full bg-sky-600 w-[24%] flex items-center justify-center" title="Investigate">Triage</div>
                  <div className="h-full bg-[#0B1F3A] w-[20%] flex items-center justify-center" title="Resolve">Fix</div>
                  <div className="h-full bg-emerald-700 w-[10%] flex items-center justify-center" title="Verify">Ver</div>
                </div>
              </div>
            )}

            <div className="flex flex-wrap gap-x-3 gap-y-1 text-[11px] text-slate-600 pt-2 border-t border-slate-200">
              <span>Det: Detect</span>
              <span>Investigate / Triage: Log analysis</span>
              <span>Fix: Resolve</span>
              <span>Ver: Verify</span>
            </div>
          </div>
        </div>
      </section>

      {/* Interactive Troubleshooting Workbench */}
      <section>
        <SectionHeading
          title={`Interactive Example: ${TROUBLESHOOTING_WORKBENCH.scenarioTitle}`}
          description={TROUBLESHOOTING_WORKBENCH.scenarioContext}
        />

        <div className="bg-white border border-slate-200 rounded-2xl overflow-hidden">
          <div
            role="tablist"
            aria-label="Troubleshooting exploration tabs"
            className="flex flex-wrap gap-1 p-2 bg-slate-100 border-b border-slate-200"
          >
            {TROUBLESHOOTING_WORKBENCH.tabs.map((tab) => {
              const active = tab.id === activeTab;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-lg transition-colors whitespace-nowrap cursor-pointer ${
                    active
                      ? 'bg-[#0B1F3A] text-white'
                      : 'text-slate-700 hover:bg-white hover:text-[#0B1F3A]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>

          <div key={currentTab.id} className="p-6 sm:p-7 animate-soft-enter">
            <h3 className="text-lg font-bold text-[#0B1F3A] mb-3">
              {currentTab.heading}
            </h3>

            {currentTab.monoLines ? (
              <div className="space-y-4">
                <p className="text-sm text-slate-600">{currentTab.intro}</p>
                <div className="rounded-xl bg-[#0B1F3A] text-sky-100 p-5 overflow-x-auto">
                  <pre className="text-xs sm:text-[13px] font-mono leading-relaxed whitespace-pre">
                    {currentTab.monoLines.join('\n')}
                  </pre>
                </div>
                <p className="text-sm text-slate-700 bg-sky-50 border border-sky-200 rounded-lg p-3.5">
                  <strong>Clue to notice:</strong> {currentTab.note}
                </p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {currentTab.items?.map((item) => (
                  <div
                    key={item.title}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4"
                  >
                    <div className="flex items-baseline justify-between gap-2 mb-1.5">
                      <h4 className="text-sm font-bold text-[#0B1F3A]">
                        {item.title}
                      </h4>
                      {item.likelihood && (
                        <span className="text-xs font-mono text-sky-800">
                          Likelihood: {item.likelihood}
                        </span>
                      )}
                    </div>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Traditional vs AI-Assisted Troubleshooting Table */}
      <section>
        <SectionHeading
          title="Traditional vs AI-Assisted Troubleshooting"
          description="Notice the bottom row: accountability for evidence checks and production approvals always stays with humans."
        />
        <div className="overflow-x-auto bg-white border border-slate-200 rounded-xl">
          <table className="w-full text-left border-collapse min-w-[640px]">
            <thead>
              <tr className="bg-[#0B1F3A] text-white text-xs font-semibold">
                <th className="py-3.5 px-5 w-1/4">Stage</th>
                <th className="py-3.5 px-5 w-[37.5%]">Traditional Troubleshooting</th>
                <th className="py-3.5 px-5 w-[37.5%]">AI-Assisted Troubleshooting</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-sm">
              {TRADITIONAL_VS_AI_ASSISTED.map((row) => (
                <tr key={row.stage} className="align-top">
                  <td className="py-3.5 px-5 font-semibold text-[#0B1F3A]">
                    {row.stage}
                  </td>
                  <td className="py-3.5 px-5 text-slate-600 leading-relaxed">
                    {row.traditional}
                  </td>
                  <td className="py-3.5 px-5 text-slate-800 bg-sky-50/40 leading-relaxed">
                    {row.aiAssisted}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ModuleFooterNav
        prevId="implementation"
        nextId="cloud-architecture"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
