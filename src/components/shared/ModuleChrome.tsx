import React from 'react';
import { ArrowLeft, ArrowRight, CheckCircle2, Circle } from 'lucide-react';
import { NavRouteId } from '../../types/aiops';
import { getNavItem } from '../../data/curriculum';

interface PageHeaderProps {
  kicker?: string;
  title: string;
  subtitle: string;
  meta?: string[];
  isCompleted?: boolean;
  onToggleComplete?: () => void;
}

export function PageHeader({
  kicker,
  title,
  subtitle,
  meta,
  isCompleted,
  onToggleComplete,
}: PageHeaderProps) {
  return (
    <header className="pb-6 border-b border-slate-200">
      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
        <div className="max-w-3xl">
          {kicker && (
            <p className="text-sm font-medium text-sky-700 mb-1.5">{kicker}</p>
          )}
          <h1 className="text-3xl sm:text-4xl font-bold tracking-tight text-[#0B1F3A]">
            {title}
          </h1>
          <p className="mt-2.5 text-base text-slate-600 leading-relaxed max-w-2xl">
            {subtitle}
          </p>
          {meta && meta.length > 0 && (
            <div className="mt-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500">
              {meta.map((entry, idx) => (
                <React.Fragment key={entry}>
                  {idx > 0 && <span aria-hidden="true">·</span>}
                  <span>{entry}</span>
                </React.Fragment>
              ))}
            </div>
          )}
        </div>

        {onToggleComplete && (
          <button
            type="button"
            onClick={onToggleComplete}
            className={`inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer border ${
              isCompleted
                ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                : 'bg-white text-slate-700 border-slate-300 hover:bg-slate-50 hover:text-[#0B1F3A]'
            }`}
            aria-pressed={Boolean(isCompleted)}
          >
            {isCompleted ? (
              <CheckCircle2 className="w-4 h-4 text-emerald-700" aria-hidden="true" />
            ) : (
              <Circle className="w-4 h-4 text-slate-400" aria-hidden="true" />
            )}
            <span>{isCompleted ? 'Completed' : 'Mark Complete'}</span>
          </button>
        )}
      </div>
    </header>
  );
}

interface SectionHeadingProps {
  title: string;
  description?: string;
}

export function SectionHeading({ title, description }: SectionHeadingProps) {
  return (
    <div className="mb-5">
      <h2 className="text-xl sm:text-2xl font-bold text-[#0B1F3A] tracking-tight">
        {title}
      </h2>
      {description && (
        <p className="mt-1.5 text-sm sm:text-[15px] text-slate-600 max-w-3xl leading-relaxed">
          {description}
        </p>
      )}
    </div>
  );
}

interface ContentLabelBannerProps {
  kind: 'analogy' | 'simulation' | 'reference';
  text: string;
}

export function ContentNotice({ kind, text }: ContentLabelBannerProps) {
  const styles =
    kind === 'simulation'
      ? 'bg-sky-50 border-sky-200 text-[#0B1F3A]'
      : kind === 'reference'
      ? 'bg-slate-100 border-slate-200 text-slate-800'
      : 'bg-amber-50/70 border-amber-200 text-slate-800';

  const prefix =
    kind === 'simulation'
      ? 'Simulated Educational Activity:'
      : kind === 'reference'
      ? 'Reference Architecture Note:'
      : 'Analogy vs Real IT Practice:';

  return (
    <div className={`rounded-xl border px-4 py-3 text-sm leading-relaxed ${styles}`}>
      <strong className="font-semibold text-[#0B1F3A]">{prefix}</strong> {text}
    </div>
  );
}

interface ModuleFooterNavProps {
  prevId?: NavRouteId;
  nextId?: NavRouteId;
  currentCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (id: NavRouteId) => void;
}

export function ModuleFooterNav({
  prevId,
  nextId,
  currentCompleted,
  onToggleComplete,
  onNavigate,
}: ModuleFooterNavProps) {
  const prevItem = prevId ? getNavItem(prevId) : null;
  const nextItem = nextId ? getNavItem(nextId) : null;

  return (
    <nav
      aria-label="Module navigation"
      className="mt-12 pt-6 border-t border-slate-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3"
    >
      <div className="flex items-center gap-3">
        {prevItem && (
          <button
            type="button"
            onClick={() => onNavigate(prevItem.id)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A] transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4 shrink-0" aria-hidden="true" />
            <span className="truncate max-w-[180px]">{prevItem.shortLabel}</span>
          </button>
        )}
      </div>

      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
        <button
          type="button"
          onClick={onToggleComplete}
          className={`inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-medium rounded-lg transition-colors cursor-pointer border ${
            currentCompleted
              ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
              : 'bg-slate-100 text-slate-800 border-slate-200 hover:bg-slate-200'
          }`}
        >
          <CheckCircle2 className="w-4 h-4 shrink-0" aria-hidden="true" />
          <span>{currentCompleted ? 'Module Completed' : 'Mark Module Complete'}</span>
        </button>

        {nextItem && (
          <button
            type="button"
            onClick={() => onNavigate(nextItem.id)}
            className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold rounded-lg bg-[#0B1F3A] text-white hover:bg-[#132B4E] transition-colors cursor-pointer"
          >
            <span className="whitespace-nowrap">Next: {nextItem.shortLabel}</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        )}
      </div>
    </nav>
  );
}
