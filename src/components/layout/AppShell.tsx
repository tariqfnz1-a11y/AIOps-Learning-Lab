import React, { useEffect, useState } from 'react';
import {
  Activity,
  Award,
  BookOpen,
  CheckCircle2,
  ClipboardCheck,
  Compass,
  Cpu,
  Home,
  Layers,
  Menu,
  MessageSquareText,
  PlayCircle,
  TrendingUp,
  Waypoints,
  X,
} from 'lucide-react';
import { BRAND_INFO, LEARNING_MODULES, NAV_ITEMS } from '../../data/curriculum';
import { NavRouteId } from '../../types/aiops';

const ICON_MAP: Record<NavRouteId, React.ComponentType<{ className?: string }>> = {
  home: Home,
  fundamentals: BookOpen,
  'how-it-works': Activity,
  maturity: TrendingUp,
  types: Layers,
  benefits: Award,
  implementation: Waypoints,
  'gemini-assist': MessageSquareText,
  'cloud-architecture': Cpu,
  simulation: PlayCircle,
  assessment: ClipboardCheck,
  references: Compass,
};

interface AppShellProps {
  activeRoute: NavRouteId;
  completedModules: NavRouteId[];
  toastMessage: string | null;
  onDismissToast: () => void;
  onNavigate: (route: NavRouteId) => void;
  children: React.ReactNode;
}

export function AppShell({
  activeRoute,
  completedModules,
  toastMessage,
  onDismissToast,
  onNavigate,
  children,
}: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileMenuOpen]);

  const completedCount = LEARNING_MODULES.filter((m) =>
    completedModules.includes(m.id)
  ).length;
  const totalModules = LEARNING_MODULES.length;
  const pct = Math.round((completedCount / totalModules) * 100);

  const handleSelect = (route: NavRouteId) => {
    setMobileMenuOpen(false);
    onNavigate(route);
  };

  const renderNavGroups = () => {
    const groups: { key: string; title: string; ids: NavRouteId[] }[] = [
      { key: 'overview', title: 'Overview', ids: ['home'] },
      {
        key: 'core',
        title: 'Foundations',
        ids: ['fundamentals', 'how-it-works', 'maturity', 'types', 'benefits'],
      },
      {
        key: 'cloud',
        title: 'Cloud & Practice',
        ids: ['implementation', 'gemini-assist', 'cloud-architecture'],
      },
      { key: 'practice', title: 'Interactive Labs', ids: ['simulation', 'assessment'] },
      { key: 'resources', title: 'Sources', ids: ['references'] },
    ];

    return (
      <div className="space-y-5">
        {groups.map((group) => (
          <div key={group.key}>
            <p className="px-3 mb-1.5 text-[11px] font-semibold tracking-wider text-slate-400">
              {group.title}
            </p>
            <ul className="space-y-0.5">
              {group.ids.map((id) => {
                const item = NAV_ITEMS.find((n) => n.id === id);
                if (!item) return null;
                const Icon = ICON_MAP[id];
                const isActive = activeRoute === id;
                const isDone = completedModules.includes(id);

                return (
                  <li key={id}>
                    <button
                      type="button"
                      onClick={() => handleSelect(id)}
                      aria-current={isActive ? 'page' : undefined}
                      className={`w-full flex items-center justify-between gap-2 px-3 py-2 text-left text-[13.5px] rounded-lg transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-[#173660] text-white font-semibold'
                          : 'text-slate-200 hover:bg-white/10 hover:text-white font-normal'
                      }`}
                    >
                      <span className="flex items-center gap-2.5 min-w-0">
                        <Icon
                          className={`w-4 h-4 shrink-0 ${
                            isActive ? 'text-sky-300' : 'text-slate-400'
                          }`}
                        />
                        <span className="truncate">
                          {item.moduleNumber ? `${item.moduleNumber}. ${item.shortLabel}` : item.label}
                        </span>
                      </span>
                      {isDone && (
                        <CheckCircle2
                          className="w-3.5 h-3.5 text-emerald-400 shrink-0"
                          aria-label="Completed"
                        />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        ))}
      </div>
    );
  };

  return (
    <div className="min-h-screen flex bg-slate-50 text-slate-900">
      <a
        href="#main-content"
        onClick={(event) => {
          event.preventDefault();
          const mainEl = document.getElementById('main-content');
          if (mainEl) {
            mainEl.focus();
            mainEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }
        }}
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:px-4 focus:py-2 focus:rounded-lg focus:bg-sky-500 focus:text-[#071529] focus:font-semibold focus:text-sm focus:shadow-lg"
      >
        Skip to main content
      </a>
      {/* Desktop Left Sidebar */}
      <aside
        aria-label="Course navigation"
        className="hidden lg:flex lg:flex-col lg:w-[272px] lg:shrink-0 bg-[#0B1F3A] text-white border-r border-slate-800/40 sticky top-0 h-screen"
      >
        <div className="px-5 pt-6 pb-5 border-b border-white/10">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="text-left group cursor-pointer w-full"
          >
            <div className="text-lg font-bold tracking-tight text-white group-hover:text-sky-300 transition-colors">
              {BRAND_INFO.appName}
            </div>
            <div className="text-xs text-slate-300 mt-0.5">
              {BRAND_INFO.brand} · Educational Lab
            </div>
          </button>

          <div className="mt-4 pt-3.5 border-t border-white/10">
            <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
              <span>Course Progress</span>
              <span className="font-mono tabular-nums text-sky-300">{pct}%</span>
            </div>
            <div
              className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={pct}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Overall course progress"
            >
              <div
                className="h-full bg-sky-400 transition-all duration-300"
                style={{ width: `${pct}%` }}
              />
            </div>
            <p className="mt-1.5 text-[11px] text-slate-400 tabular-nums">
              {completedCount} of {totalModules} modules completed
            </p>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4">
          {renderNavGroups()}
        </nav>

        <div className="px-5 py-3.5 border-t border-white/10 text-[11px] text-slate-400 leading-relaxed">
          Progress stays locally in your browser. Zero accounts or external APIs required.
        </div>
      </aside>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden flex">
          <button
            type="button"
            aria-label="Close navigation menu"
            onClick={() => setMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-950/60 cursor-pointer"
          />
          <aside className="relative w-[280px] max-w-[85vw] bg-[#0B1F3A] text-white h-full flex flex-col z-10 shadow-xl">
            <div className="px-5 py-4 border-b border-white/10 flex items-center justify-between">
              <div>
                <div className="text-base font-bold text-white">{BRAND_INFO.appName}</div>
                <div className="text-xs text-slate-300">{BRAND_INFO.brand}</div>
              </div>
              <button
                type="button"
                onClick={() => setMobileMenuOpen(false)}
                aria-label="Close menu"
                className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/10 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="px-5 py-3 border-b border-white/10">
              <div className="flex items-center justify-between text-xs text-slate-300 mb-1.5">
                <span>Progress</span>
                <span className="font-mono tabular-nums text-sky-300">
                  {completedCount}/{totalModules} ({pct}%)
                </span>
              </div>
              <div className="w-full h-1.5 bg-white/15 rounded-full overflow-hidden">
                <div
                  className="h-full bg-sky-400 transition-all duration-300"
                  style={{ width: `${pct}%` }}
                />
              </div>
            </div>
            <nav className="flex-1 overflow-y-auto px-3 py-4">
              {renderNavGroups()}
            </nav>
          </aside>
        </div>
      )}

      {/* Main Content Area */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Mobile Top Bar (compact <= 56px) */}
        <header className="lg:hidden sticky top-0 z-30 h-14 bg-[#0B1F3A] text-white border-b border-white/10 px-4 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleSelect('home')}
            className="text-base font-bold tracking-tight whitespace-nowrap shrink-0 cursor-pointer"
          >
            {BRAND_INFO.appName}
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen(true)}
            aria-label="Open navigation menu"
            className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-sm font-medium cursor-pointer"
          >
            <Menu className="w-4 h-4" />
            <span>Modules</span>
          </button>
        </header>

        {/* Feedback Toast */}
        {toastMessage && (
          <div
            role="status"
            aria-live="polite"
            className="fixed bottom-5 right-5 z-40 max-w-sm bg-[#0B1F3A] text-white px-4 py-3 rounded-xl shadow-lg border border-sky-400/30 flex items-center justify-between gap-3 text-sm"
          >
            <span>{toastMessage}</span>
            <button
              type="button"
              onClick={onDismissToast}
              aria-label="Dismiss message"
              className="p-1 text-slate-300 hover:text-white cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        )}

        <main id="main-content" tabIndex={-1} className="flex-1 w-full max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 py-8 lg:py-10 focus:outline-none">
          <div key={activeRoute} className="animate-soft-enter">
            {children}
          </div>
        </main>

        {/* Footer */}
        <footer className="border-t border-slate-200 bg-white mt-auto">
          <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-10 py-6 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
              <p className="font-medium text-[#0B1F3A]">{BRAND_INFO.copyright}</p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-slate-600">
                <button
                  type="button"
                  onClick={() => handleSelect('references')}
                  className="hover:text-[#0B1F3A] underline-offset-4 hover:underline cursor-pointer"
                >
                  References & Sources
                </button>
                <a
                  href={BRAND_INFO.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0B1F3A] underline-offset-4 hover:underline"
                >
                  GitHub
                </a>
                <a
                  href={BRAND_INFO.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-[#0B1F3A] underline-offset-4 hover:underline"
                >
                  LinkedIn
                </a>
              </div>
            </div>
            <p className="text-xs text-slate-500 leading-relaxed max-w-4xl">
              {BRAND_INFO.disclaimer}
            </p>
          </div>
        </footer>
      </div>
    </div>
  );
}
