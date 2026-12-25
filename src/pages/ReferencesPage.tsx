import { ExternalLink } from 'lucide-react';
import { BRAND_INFO, OFFICIAL_REFERENCES } from '../data/curriculum';
import { NavRouteId } from '../types/aiops';
import { PageHeader, SectionHeading } from '../components/shared/ModuleChrome';

interface ReferencesPageProps {
  onNavigate: (route: NavRouteId) => void;
}

export function ReferencesPage({ onNavigate }: ReferencesPageProps) {
  return (
    <div className="space-y-10">
      <PageHeader
        kicker="Sources & Transparency"
        title="References and Official Documentation"
        subtitle="Explore primary Google Cloud documentation alongside a clear distinction between real cloud products, educational analogies, and simulated classroom exercises."
      />

      {/* Distinction Legend */}
      <section>
        <SectionHeading
          title="How to Read This Learning Lab"
          description="To keep educational explanations honest and technically accurate, three types of content are distinguished throughout the site:"
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-mono font-semibold text-sky-700 mb-1.5">
              Category 01
            </p>
            <h3 className="text-base font-bold text-[#0B1F3A]">
              Real Google Cloud Services
            </h3>
            <p className="mt-1.5 text-sm text-slate-600 leading-relaxed">
              Cloud Logging, Cloud Monitoring, Cloud Trace, BigQuery, Vertex AI / Gemini, Gemini Cloud Assist, Cloud Run, Cloud Run functions, and Workflows — linked to official documentation below.
            </p>
          </div>
          <div className="bg-amber-50/60 border border-amber-200 rounded-xl p-5">
            <p className="text-xs font-mono font-semibold text-amber-900 mb-1.5">
              Category 02
            </p>
            <h3 className="text-base font-bold text-[#0B1F3A]">
              Educational Analogies
            </h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              School-management examples (attendance sheets, bus delays, exam halls) used strictly to introduce intuition for beginners without implying software works identically.
            </p>
          </div>
          <div className="bg-sky-50/70 border border-sky-200 rounded-xl p-5">
            <p className="text-xs font-mono font-semibold text-[#0B1F3A] mb-1.5">
              Category 03
            </p>
            <h3 className="text-base font-bold text-[#0B1F3A]">
              Simulated Examples
            </h3>
            <p className="mt-1.5 text-sm text-slate-700 leading-relaxed">
              Sample log lines, latency metrics, trace timings, and the examination portal incident simulation all run locally with static data — never connected to live cloud accounts.
            </p>
          </div>
        </div>
      </section>

      {/* Official Links */}
      <section className="space-y-6">
        <SectionHeading
          title="Official Google Cloud Documentation"
          description="External links open in a new tab. All explanations inside AIOps Learning Lab are originally authored summaries for educational clarity."
        />

        {OFFICIAL_REFERENCES.map((group) => (
          <div
            key={group.category}
            className="bg-white border border-slate-200 rounded-2xl overflow-hidden"
          >
            <div className="px-5 py-3.5 bg-slate-100 border-b border-slate-200">
              <h3 className="text-sm font-bold text-[#0B1F3A]">{group.category}</h3>
            </div>
            <ul className="divide-y divide-slate-200">
              {group.items.map((ref) => (
                <li
                  key={ref.url}
                  className="p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-slate-50/70 transition-colors"
                >
                  <div>
                    <h4 className="text-base font-semibold text-[#0B1F3A]">
                      {ref.title}
                    </h4>
                    <p className="text-sm text-slate-600 mt-1 leading-relaxed max-w-2xl">
                      {ref.description}
                    </p>
                  </div>
                  <a
                    href={ref.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-xs sm:text-sm font-medium text-[#0B1F3A] hover:border-sky-600 whitespace-nowrap shrink-0 self-start sm:self-center transition-colors"
                  >
                    <span>Visit Docs</span>
                    <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {/* Independent Disclaimer & Creator */}
      <section className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 space-y-4">
        <h2 className="text-xl font-bold text-[#0B1F3A]">
          Educational Disclaimer &amp; Attribution
        </h2>
        <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed max-w-3xl">
          {BRAND_INFO.disclaimer}
        </p>
        <p className="text-sm text-slate-600 leading-relaxed max-w-3xl">
          Created by <strong>{BRAND_INFO.brand} ({BRAND_INFO.creator})</strong> as an open, static educational resource. No copyrighted articles are reproduced; all instructional text, diagrams, analogies, and assessment questions are original educational material.
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href={BRAND_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#132B4E]"
          >
            <span>TM Bhinder on GitHub</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={BRAND_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50"
          >
            <span>LinkedIn Profile</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <button
            type="button"
            onClick={() => onNavigate('home')}
            className="px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            Return Home
          </button>
        </div>
      </section>
    </div>
  );
}
