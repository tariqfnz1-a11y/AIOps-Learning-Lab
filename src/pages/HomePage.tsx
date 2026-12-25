import React, { useEffect, useRef, useState } from 'react';
import {
  Activity,
  ArrowRight,
  CheckCircle2,
  Circle,
  ExternalLink,
  Eye,
  PlayCircle,
  RotateCcw,
  SearchCheck,
  Zap,
} from 'lucide-react';
import heroArchImg from '../assets/images/hero_aiops_architecture_1798182720171.jpg';
import {
  BRAND_INFO,
  LEARNING_MODULES,
  LEARNING_OBJECTIVES,
  getNavItem,
} from '../data/curriculum';
import { LearningProgressState, NavRouteId, StageKey } from '../types/aiops';
import { SectionHeading } from '../components/shared/ModuleChrome';

interface HomePageProps {
  progress: LearningProgressState;
  storageAvailable: boolean;
  onNavigate: (route: NavRouteId, initialStage?: StageKey) => void;
  onToggleComplete: (id: NavRouteId) => void;
  onResetProgress: () => void;
}

export function HomePage({
  progress,
  storageAvailable,
  onNavigate,
  onToggleComplete,
  onResetProgress,
}: HomePageProps) {
  const [confirmReset, setConfirmReset] = useState(false);
  const cancelResetRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!confirmReset) return;
    cancelResetRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setConfirmReset(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [confirmReset]);

  const completedCount = LEARNING_MODULES.filter((m) =>
    progress.completedModules.includes(m.id)
  ).length;
  const totalCount = LEARNING_MODULES.length;
  const percentage = Math.round((completedCount / totalCount) * 100);

  const nextModule =
    LEARNING_MODULES.find((m) => !progress.completedModules.includes(m.id)) ??
    LEARNING_MODULES[0];

  const lastCompletedItem = progress.lastCompletedModule
    ? getNavItem(progress.lastCompletedModule)
    : null;

  const coreStages: {
    key: StageKey;
    title: string;
    summary: string;
    detail: string;
    icon: React.ComponentType<{ className?: string }>;
  }[] = [
    {
      key: 'observe',
      title: 'OBSERVE',
      summary: 'Collect logs, metrics and traces.',
      detail: 'Build reliable visibility across applications, infrastructure, and user journeys.',
      icon: Eye,
    },
    {
      key: 'engage',
      title: 'ENGAGE',
      summary: 'Analyse data, investigate problems and generate insights.',
      detail: 'Correlate noisy alerts, detect anomalies, and uncover likely root causes faster.',
      icon: SearchCheck,
    },
    {
      key: 'act',
      title: 'ACT',
      summary: 'Automate appropriate responses and remediation.',
      detail: 'Coordinate approved fixes, escalate with context, and verify recovery.',
      icon: Zap,
    },
  ];

  const handleConfirmReset = () => {
    onResetProgress();
    setConfirmReset(false);
  };

  return (
    <div className="space-y-14">
      {/* A. Hero Section */}
      <section className="rounded-2xl bg-[#0B1F3A] text-white overflow-hidden">
        <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-6 p-8 sm:p-10 lg:p-12 flex flex-col justify-center">
            <p className="text-sm font-medium text-sky-300 mb-3">
              {BRAND_INFO.tagline} · {BRAND_INFO.brand}
            </p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight leading-[1.1] text-white">
              {BRAND_INFO.appName}
            </h1>
            <p className="mt-4 text-base sm:text-lg text-slate-200 leading-relaxed max-w-xl">
              {BRAND_INFO.heroSubtitle}
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => onNavigate('fundamentals')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-sky-500 text-[#071529] font-semibold text-sm hover:bg-sky-400 transition-colors cursor-pointer"
              >
                <span>Start Learning</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('cloud-architecture')}
                className="inline-flex items-center gap-2 px-5 py-3 rounded-lg border border-white/25 text-white font-medium text-sm hover:bg-white/10 transition-colors cursor-pointer"
              >
                <span>Explore Architecture</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 relative min-h-[240px] lg:min-h-[340px] bg-[#071529]">
            <img
              src={heroArchImg}
              alt="Isometric illustration of the three-stage Observe, Engage, and Act AIOps pipeline"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover object-center"
            />
            <div
              className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#0B1F3A] to-transparent pointer-events-none"
              aria-hidden="true"
            />
          </div>
        </div>
      </section>

      {/* Personal Learning Progress Dashboard */}
      <section aria-labelledby="progress-heading" className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-3">
          <div>
            <h2 id="progress-heading" className="text-xl sm:text-2xl font-bold text-[#0B1F3A]">
              Your Learning Dashboard
            </h2>
            <p className="mt-1 text-sm text-slate-600">
              {storageAvailable
                ? 'Progress is stored locally in your browser. No login or account is required.'
                : 'Browser storage is unavailable right now; progress will work for this session only.'}
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => onNavigate(nextModule.id)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-[#0B1F3A] text-white text-sm font-medium hover:bg-[#132B4E] transition-colors cursor-pointer"
            >
              <span>{completedCount === 0 ? 'Begin Module 1' : 'Continue Learning'}</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => setConfirmReset(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg border border-slate-300 bg-white text-slate-700 text-sm font-medium hover:bg-slate-50 transition-colors cursor-pointer"
            >
              <RotateCcw className="w-4 h-4" aria-hidden="true" />
              <span>Reset Progress</span>
            </button>
          </div>
        </div>

        {/* Summary Metrics Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Overall Progress</p>
            <p className="mt-1.5 text-3xl font-bold font-mono tabular-nums text-[#0B1F3A]">
              {percentage}%
            </p>
            <div className="mt-3 w-full h-2 bg-slate-100 rounded-full overflow-hidden">
              <div
                className="h-full bg-sky-600 transition-all duration-300"
                style={{ width: `${percentage}%` }}
              />
            </div>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Modules Completed</p>
            <p className="mt-1.5 text-3xl font-bold font-mono tabular-nums text-[#0B1F3A]">
              {completedCount} <span className="text-lg font-normal text-slate-400">/ {totalCount}</span>
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {completedCount === totalCount
                ? 'All ten modules finished'
                : `${totalCount - completedCount} module${totalCount - completedCount === 1 ? '' : 's'} remaining`}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Quiz Assessment</p>
            <p className="mt-1.5 text-3xl font-bold font-mono tabular-nums text-[#0B1F3A]">
              {progress.quizResult ? `${progress.quizResult.percentage}%` : '—'}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {progress.quizResult
                ? `${progress.quizResult.category} · ${progress.quizResult.score}/${progress.quizResult.totalPoints} correct`
                : 'Not attempted yet'}
            </p>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5">
            <p className="text-xs font-medium text-slate-500">Last Completed</p>
            <p className="mt-1.5 text-base font-semibold text-[#0B1F3A] truncate">
              {lastCompletedItem ? lastCompletedItem.label : 'None yet'}
            </p>
            <p className="mt-2 text-xs text-slate-600">
              {progress.simulationResult
                ? `Simulation: ${progress.simulationResult.score}/${progress.simulationResult.maxScore} pts`
                : 'Try the exam portal simulation'}
            </p>
          </div>
        </div>
      </section>

      {/* Reset Confirmation Modal */}
      {confirmReset && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="reset-dialog-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/50"
        >
          <div className="bg-white border border-slate-200 rounded-xl shadow-xl max-w-md w-full p-6">
            <h3 id="reset-dialog-title" className="text-lg font-bold text-[#0B1F3A]">
              Reset All Learning Progress?
            </h3>
            <p className="mt-2 text-sm text-slate-600 leading-relaxed">
              This will clear your completed module checkmarks, saved quiz score, and simulation result from this browser.
            </p>
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                ref={cancelResetRef}
                type="button"
                onClick={() => setConfirmReset(false)}
                className="px-4 py-2 text-sm font-medium rounded-lg border border-slate-300 text-slate-700 hover:bg-slate-50 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleConfirmReset}
                className="px-4 py-2 text-sm font-semibold rounded-lg bg-red-700 text-white hover:bg-red-800 cursor-pointer"
              >
                Confirm Reset
              </button>
            </div>
          </div>
        </div>
      )}

      {/* B. Introduction */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-7">
          <SectionHeading
            title="What You Will Explore in Plain Language"
            description="Modern websites, apps, and cloud services produce millions of warning signals and logs every hour. AIOps — Artificial Intelligence for IT Operations — helps teams turn that noise into clear decisions."
          />
          <p className="text-[15px] text-slate-700 leading-relaxed max-w-2xl">
            Designed for beginners, educators, students, and IT professionals, this lab avoids hype and black-box claims. Every concept separates <strong>established technical facts</strong> from <strong>school-management analogies</strong> and <strong>educational simulations</strong> — so you finish knowing both the big picture and how Google Cloud services fit together responsibly.
          </p>
        </div>

        <div className="lg:col-span-5 bg-white border border-slate-200 rounded-xl p-6">
          <h3 className="text-base font-bold text-[#0B1F3A] mb-3">
            Three Principles Behind This Lab
          </h3>
          <ul className="space-y-3 text-sm text-slate-700">
            <li className="flex items-start gap-2.5">
              <Activity className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>Human oversight matters:</strong> AI assists diagnosis, while engineers verify evidence and approve risky production changes.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>100% browser-based:</strong> Every diagram, simulation, and quiz runs locally with zero paid APIs or external accounts.</span>
            </li>
            <li className="flex items-start gap-2.5">
              <SearchCheck className="w-4 h-4 text-sky-700 shrink-0 mt-0.5" aria-hidden="true" />
              <span><strong>Fact vs analogy clarity:</strong> School analogies simplify ideas without distorting real cloud engineering reality.</span>
            </li>
          </ul>
        </div>
      </section>

      {/* C. Three Prominent Interactive Cards */}
      <section>
        <SectionHeading
          title="The Core AIOps Cycle"
          description="Select any stage below to jump directly into the interactive lifecycle explorer."
        />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {coreStages.map((stage, index) => {
            const Icon = stage.icon;
            return (
              <button
                key={stage.key}
                type="button"
                onClick={() => onNavigate('how-it-works', stage.key)}
                className="group text-left bg-white border border-slate-200 rounded-xl p-6 hover:border-sky-600 hover:shadow-sm transition-all cursor-pointer flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-mono font-semibold text-sky-700 tabular-nums">
                      0{index + 1}
                    </span>
                    <Icon
                      className="w-5 h-5 text-[#0B1F3A] group-hover:text-sky-700 transition-colors"
                      aria-hidden="true"
                    />
                  </div>
                  <h3 className="text-lg font-bold tracking-tight text-[#0B1F3A]">
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-sm font-medium text-slate-800">
                    {stage.summary}
                  </p>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {stage.detail}
                  </p>
                </div>
                <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-sky-700 group-hover:gap-2.5 transition-all">
                  <span>Inspect {stage.title.charAt(0) + stage.title.slice(1).toLowerCase()}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* D. Ten-Module Learning Pathway */}
      <section>
        <SectionHeading
          title="Ten-Module Learning Pathway"
          description="Work through the course sequentially or jump straight to any topic. You can toggle completion directly on each row or inside each module."
        />
        <div className="bg-white border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
          {LEARNING_MODULES.map((mod) => {
            const isDone = progress.completedModules.includes(mod.id);
            return (
              <div
                key={mod.id}
                className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 px-5 py-4 hover:bg-slate-50/80 transition-colors"
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleComplete(mod.id)}
                    aria-label={`Mark Module ${mod.moduleNumber}: ${mod.label} as ${isDone ? 'incomplete' : 'complete'}`}
                    aria-pressed={isDone}
                    className="mt-0.5 shrink-0 cursor-pointer text-slate-400 hover:text-emerald-700 transition-colors"
                  >
                    {isDone ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-700" />
                    ) : (
                      <Circle className="w-5 h-5" />
                    )}
                  </button>
                  <div className="min-w-0">
                    <button
                      type="button"
                      onClick={() => onNavigate(mod.id)}
                      className="text-left group cursor-pointer"
                    >
                      <span className="text-xs font-mono text-slate-500 tabular-nums">
                        Module {mod.moduleNumber}
                        {mod.estimatedMinutes ? ` · ${mod.estimatedMinutes} min` : ''}
                        {isDone ? ' · Completed' : ''}
                      </span>
                      <h3 className="text-base font-semibold text-[#0B1F3A] group-hover:text-sky-700 transition-colors">
                        {mod.label}
                      </h3>
                    </button>
                    <p className="text-sm text-slate-600 mt-0.5 leading-relaxed">
                      {mod.summary}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => onNavigate(mod.id)}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-sky-700 hover:text-[#0B1F3A] whitespace-nowrap shrink-0 self-start sm:self-center ml-8 sm:ml-0 cursor-pointer"
                >
                  <span>{isDone ? 'Review' : 'Open'}</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* E. Learning Objectives */}
      <section>
        <SectionHeading
          title="Learning Objectives"
          description="After completing this course, you will be able to:"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-4">
          {LEARNING_OBJECTIVES.map((obj, index) => (
            <div key={obj} className="flex items-start gap-3 py-2 border-b border-slate-200/80">
              <span className="text-xs font-mono font-semibold text-sky-700 tabular-nums mt-1">
                {String(index + 1).padStart(2, '0')}
              </span>
              <p className="text-sm sm:text-[15px] text-slate-700 leading-relaxed">{obj}</p>
            </div>
          ))}
        </div>
      </section>

      {/* F. Practical Learning Preview */}
      <section className="rounded-2xl bg-[#0B1F3A] text-white p-8 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
        <div className="lg:col-span-8">
          <p className="text-sm font-medium text-sky-300 mb-2">
            Hands-On Practice · Module 9
          </p>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight text-white">
            Online Examination Portal Incident Simulation
          </h2>
          <p className="mt-3 text-slate-200 text-sm sm:text-base leading-relaxed max-w-2xl">
            Step into the role of an IT operations manager during a major examination. Inspect simulated logs, metrics, and traces, evaluate root-cause hypotheses, choose safe approved responses, and verify service recovery.
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end">
          <button
            type="button"
            onClick={() => onNavigate('simulation')}
            className="inline-flex items-center gap-2 px-5 py-3 rounded-lg bg-white text-[#0B1F3A] font-semibold text-sm hover:bg-sky-50 transition-colors cursor-pointer"
          >
            <PlayCircle className="w-4 h-4" aria-hidden="true" />
            <span>Launch Simulation</span>
          </button>
        </div>
      </section>

      {/* G. About TM Bhinder */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="max-w-2xl">
          <p className="text-xs font-medium text-slate-500 mb-1">About the Creator</p>
          <h2 className="text-xl font-bold text-[#0B1F3A]">
            Created by {BRAND_INFO.brand} ({BRAND_INFO.creator})
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-slate-600 leading-relaxed">
            Built as part of the TM Bhinder collection of practical, beginner-friendly AI and interactive learning resources. Everything is crafted for clarity, technical accuracy, and free browser-based exploration.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <a
            href={BRAND_INFO.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A] transition-colors"
          >
            <span>GitHub Profile</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
          <a
            href={BRAND_INFO.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 hover:text-[#0B1F3A] transition-colors"
          >
            <span>LinkedIn</span>
            <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
          </a>
        </div>
      </section>
    </div>
  );
}
