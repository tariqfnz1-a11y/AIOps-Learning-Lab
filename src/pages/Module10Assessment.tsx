import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  RotateCcw,
  XCircle,
} from 'lucide-react';
import {
  ASSESSMENT_QUESTIONS,
  ASSESSMENT_SECTIONS,
  evaluateAnswer,
  getPerformanceCategory,
} from '../data/assessmentData';
import { getNavItem } from '../data/curriculum';
import { NavRouteId, QuizResultRecord } from '../types/aiops';
import {
  ModuleFooterNav,
  PageHeader,
} from '../components/shared/ModuleChrome';

interface Module10Props {
  isCompleted: boolean;
  onToggleComplete: () => void;
  onNavigate: (route: NavRouteId) => void;
  onSaveQuizResult: (record: QuizResultRecord) => void;
}

export function Module10Assessment({
  isCompleted,
  onToggleComplete,
  onNavigate,
  onSaveQuizResult,
}: Module10Props) {
  const [currentIndex, setCurrentIndex] = useState<number>(0);
  const [answers, setAnswers] = useState<Record<number, string[]>>({});
  const [submitted, setSubmitted] = useState<boolean>(false);
  const [confirmIncomplete, setConfirmIncomplete] = useState<boolean>(false);
  const [reviewFilter, setReviewFilter] = useState<'all' | 'incorrect' | 'correct'>('all');

  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const currentQuestion = ASSESSMENT_QUESTIONS[currentIndex];
  const answeredCount = ASSESSMENT_QUESTIONS.filter(
    (q) => (answers[q.id]?.length ?? 0) > 0
  ).length;
  const progressPct = Math.round((answeredCount / totalQuestions) * 100);

  const handleSelectOption = (questionId: number, optionId: string, isMultiple: boolean) => {
    if (submitted) return;
    setAnswers((prev) => {
      const existing = prev[questionId] ?? [];
      if (!isMultiple) {
        return { ...prev, [questionId]: [optionId] };
      }
      return {
        ...prev,
        [questionId]: existing.includes(optionId)
          ? existing.filter((id) => id !== optionId)
          : [...existing, optionId],
      };
    });
  };

  const finalizeSubmission = () => {
    const score = ASSESSMENT_QUESTIONS.reduce(
      (sum, q) => sum + (evaluateAnswer(q, answers[q.id] ?? []) ? 1 : 0),
      0
    );
    const percentage = Math.round((score / totalQuestions) * 100);
    const cat = getPerformanceCategory(percentage);

    onSaveQuizResult({
      score,
      totalPoints: totalQuestions,
      percentage,
      category: cat.label,
      completedAt: new Date().toISOString(),
    });
    setConfirmIncomplete(false);
    setSubmitted(true);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSubmit = () => {
    if (answeredCount < totalQuestions && !confirmIncomplete) {
      setConfirmIncomplete(true);
      return;
    }
    finalizeSubmission();
  };

  const handleRestart = () => {
    setAnswers({});
    setCurrentIndex(0);
    setSubmitted(false);
    setConfirmIncomplete(false);
    setReviewFilter('all');
  };

  const score = submitted
    ? ASSESSMENT_QUESTIONS.reduce(
        (sum, q) => sum + (evaluateAnswer(q, answers[q.id] ?? []) ? 1 : 0),
        0
      )
    : 0;
  const percentage = submitted ? Math.round((score / totalQuestions) * 100) : 0;
  const category = getPerformanceCategory(percentage);

  const reviewQuestions = ASSESSMENT_QUESTIONS.filter((q) => {
    if (reviewFilter === 'all') return true;
    const isCorrect = evaluateAnswer(q, answers[q.id] ?? []);
    return reviewFilter === 'correct' ? isCorrect : !isCorrect;
  });

  return (
    <div className="space-y-8">
      <PageHeader
        kicker="Module 10 of 10 · Knowledge Check"
        title="AIOps Knowledge Assessment"
        subtitle="Test your understanding across all ten modules with 28 questions spanning multiple choice, multiple-answer, true/false, and scenario-based decisions. Explanations appear after you submit."
        meta={['28 questions', 'Sections A–H', 'Offline browser grading']}
        isCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
      />

      {!submitted ? (
        <div className="space-y-6">
          {/* Progress Bar */}
          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-[#0B1F3A]">
                Section {currentQuestion.section}: {currentQuestion.sectionTitle}
              </span>
              <span className="font-mono tabular-nums text-slate-600 text-xs">
                Answered {answeredCount} / {totalQuestions} ({progressPct}%)
              </span>
            </div>
            <div
              className="w-full h-2 bg-slate-100 rounded-full overflow-hidden"
              role="progressbar"
              aria-valuenow={progressPct}
              aria-valuemin={0}
              aria-valuemax={100}
            >
              <div
                className="h-full bg-sky-600 transition-all duration-200"
                style={{ width: `${progressPct}%` }}
              />
            </div>

            {/* Question Navigator Strip */}
            <div className="flex flex-wrap gap-1.5 pt-2">
              {ASSESSMENT_QUESTIONS.map((q, idx) => {
                const isActive = idx === currentIndex;
                const isAnswered = (answers[q.id]?.length ?? 0) > 0;
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => setCurrentIndex(idx)}
                    aria-label={`Go to question ${q.id}${isAnswered ? ' (answered)' : ''}`}
                    aria-current={isActive ? 'true' : undefined}
                    className={`w-8 h-8 rounded-md text-xs font-mono tabular-nums font-medium border transition-colors cursor-pointer ${
                      isActive
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : isAnswered
                        ? 'bg-sky-50 text-sky-900 border-sky-300'
                        : 'bg-white text-slate-600 border-slate-200 hover:border-slate-400'
                    }`}
                  >
                    {q.id}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Active Question Card */}
          <article
            key={currentQuestion.id}
            className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-8 animate-soft-enter"
          >
            <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-slate-500 mb-3">
              <span className="font-mono font-semibold text-sky-700">
                Question {currentQuestion.id} of {totalQuestions}
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {currentQuestion.type === 'multiple'
                  ? 'Multiple-answer (select all that apply)'
                  : currentQuestion.type === 'truefalse'
                  ? 'True / False'
                  : currentQuestion.type === 'scenario'
                  ? 'Scenario Decision'
                  : 'Single-answer multiple choice'}
              </span>
              {currentQuestion.context && (
                <>
                  <span aria-hidden="true">·</span>
                  <span>{currentQuestion.context}</span>
                </>
              )}
            </div>

            <h2 className="text-lg sm:text-xl font-bold text-[#0B1F3A] leading-snug max-w-3xl">
              {currentQuestion.prompt}
            </h2>

            <div className="mt-6 space-y-3">
              {currentQuestion.options.map((opt) => {
                const selected = (answers[currentQuestion.id] ?? []).includes(opt.id);
                const isMultiple = currentQuestion.type === 'multiple';

                return (
                  <button
                    key={opt.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() =>
                      handleSelectOption(currentQuestion.id, opt.id, isMultiple)
                    }
                    className={`w-full text-left p-4 rounded-xl border text-sm leading-relaxed transition-colors cursor-pointer flex items-start gap-3 ${
                      selected
                        ? 'bg-[#0B1F3A] text-white border-[#0B1F3A]'
                        : 'bg-slate-50 text-slate-800 border-slate-200 hover:border-sky-500'
                    }`}
                  >
                    <span
                      className={`mt-0.5 w-5 h-5 shrink-0 flex items-center justify-center text-[11px] font-mono border ${
                        isMultiple ? 'rounded' : 'rounded-full'
                      } ${
                        selected
                          ? 'bg-sky-400 text-[#071529] border-sky-400 font-bold'
                          : 'bg-white text-slate-500 border-slate-300'
                      }`}
                    >
                      {opt.id.toUpperCase()}
                    </span>
                    <span>{opt.label}</span>
                  </button>
                );
              })}
            </div>

            {/* Bottom Controls */}
            {confirmIncomplete && answeredCount < totalQuestions && (
              <div className="mt-6 rounded-xl bg-amber-50 border border-amber-200 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm">
                <p className="text-amber-950">
                  <strong>{totalQuestions - answeredCount} question{totalQuestions - answeredCount === 1 ? '' : 's'} unanswered.</strong> Submit now anyway, or continue answering?
                </p>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={() => setConfirmIncomplete(false)}
                    className="px-3 py-1.5 rounded-lg border border-amber-300 bg-white text-amber-950 text-xs font-medium hover:bg-amber-100/50 cursor-pointer"
                  >
                    Keep Answering
                  </button>
                  <button
                    type="button"
                    onClick={finalizeSubmission}
                    className="px-3 py-1.5 rounded-lg bg-[#0B1F3A] text-white text-xs font-semibold hover:bg-[#132B4E] cursor-pointer"
                  >
                    Submit Now
                  </button>
                </div>
              </div>
            )}

            <div className="mt-8 pt-5 border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={currentIndex === 0}
                  onClick={() => setCurrentIndex((i) => Math.max(0, i - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <ArrowLeft className="w-4 h-4" aria-hidden="true" />
                  <span>Previous</span>
                </button>
                <button
                  type="button"
                  disabled={currentIndex === totalQuestions - 1}
                  onClick={() =>
                    setCurrentIndex((i) => Math.min(totalQuestions - 1, i + 1))
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg border border-slate-300 text-sm font-medium text-slate-700 hover:bg-slate-50 disabled:opacity-40 cursor-pointer"
                >
                  <span>Next</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleSubmit}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-lg bg-[#0B1F3A] text-white text-sm font-semibold hover:bg-[#132B4E] cursor-pointer"
              >
                <span>
                  {answeredCount < totalQuestions
                    ? `Submit Assessment (${answeredCount}/${totalQuestions})`
                    : 'Submit Assessment'}
                </span>
              </button>
            </div>
          </article>
        </div>
      ) : (
        <div className="space-y-8 animate-soft-enter">
          {/* Results Summary Banner */}
          <section className="rounded-2xl bg-[#0B1F3A] text-white p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-mono text-sky-300 mb-1">
                Assessment Results
              </p>
              <h2 className="text-3xl font-bold">{category.label}</h2>
              <p className="mt-2 text-sm text-slate-200 max-w-xl leading-relaxed">
                {category.guidance}
              </p>
              <button
                type="button"
                onClick={handleRestart}
                className="mt-5 inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-sky-500 text-[#071529] text-sm font-semibold hover:bg-sky-400 transition-colors cursor-pointer"
              >
                <RotateCcw className="w-4 h-4" aria-hidden="true" />
                <span>Restart Assessment</span>
              </button>
            </div>

            <div className="bg-white/10 border border-white/15 rounded-xl p-5 min-w-[200px] text-center">
              <p className="text-xs text-slate-300">Final Score</p>
              <p className="text-4xl font-bold font-mono tabular-nums mt-1 text-white">
                {percentage}%
              </p>
              <p className="text-sm font-mono tabular-nums text-sky-300 mt-1">
                {score} / {totalQuestions} correct
              </p>
            </div>
          </section>

          {/* Section Breakdown */}
          <section className="bg-white border border-slate-200 rounded-2xl p-6">
            <h3 className="text-lg font-bold text-[#0B1F3A] mb-4">
              Performance by Section
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
              {ASSESSMENT_SECTIONS.map((sec) => {
                const secQs = ASSESSMENT_QUESTIONS.filter((q) => q.section === sec.id);
                const secCorrect = secQs.filter((q) =>
                  evaluateAnswer(q, answers[q.id] ?? [])
                ).length;
                return (
                  <div
                    key={sec.id}
                    className="rounded-xl bg-slate-50 border border-slate-200 p-4"
                  >
                    <p className="text-xs font-mono text-sky-700 font-semibold">
                      Section {sec.id}
                    </p>
                    <p className="text-sm font-semibold text-[#0B1F3A] mt-0.5 leading-snug">
                      {sec.title}
                    </p>
                    <p className="text-sm font-mono tabular-nums text-slate-700 mt-2">
                      {secCorrect} / {secQs.length}
                    </p>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Answer Review */}
          <section className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <h3 className="text-xl font-bold text-[#0B1F3A]">
                Detailed Answer Review
              </h3>
              <div className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg self-start">
                {(
                  [
                    { id: 'all', label: `All (${totalQuestions})` },
                    { id: 'incorrect', label: `Incorrect (${totalQuestions - score})` },
                    { id: 'correct', label: `Correct (${score})` },
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setReviewFilter(tab.id)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-md cursor-pointer ${
                      reviewFilter === tab.id
                        ? 'bg-white text-[#0B1F3A] shadow-sm'
                        : 'text-slate-600 hover:text-[#0B1F3A]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              {reviewQuestions.map((q) => {
                const chosen = answers[q.id] ?? [];
                const correct = evaluateAnswer(q, chosen);

                return (
                  <div
                    key={q.id}
                    className="bg-white border border-slate-200 rounded-xl p-5 space-y-3"
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-xs font-mono text-slate-500">
                          Q{q.id} · Section {q.section}: {q.sectionTitle}
                        </p>
                        <h4 className="text-sm sm:text-base font-bold text-[#0B1F3A] mt-0.5">
                          {q.prompt}
                        </h4>
                      </div>
                      <span
                        className={`inline-flex items-center gap-1 text-xs font-semibold shrink-0 ${
                          correct ? 'text-emerald-700' : 'text-red-700'
                        }`}
                      >
                        {correct ? (
                          <>
                            <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                            <span>Correct</span>
                          </>
                        ) : (
                          <>
                            <XCircle className="w-4 h-4" aria-hidden="true" />
                            <span>Incorrect</span>
                          </>
                        )}
                      </span>
                    </div>

                    <div className="text-xs sm:text-sm space-y-1 text-slate-700">
                      <p>
                        <strong>Your answer:</strong>{' '}
                        {chosen.length > 0
                          ? chosen
                              .map((id) => q.options.find((o) => o.id === id)?.label ?? id)
                              .join(' ; ')
                          : 'No answer selected'}
                      </p>
                      {!correct && (
                        <p className="text-emerald-900">
                          <strong>Correct answer:</strong>{' '}
                          {q.correctOptionIds
                            .map((id) => q.options.find((o) => o.id === id)?.label ?? id)
                            .join(' ; ')}
                        </p>
                      )}
                    </div>

                    <div className="pt-2 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-sm">
                      <p className="text-slate-600 leading-relaxed">
                        <strong className="text-[#0B1F3A]">Explanation:</strong> {q.explanation}
                      </p>
                      {!correct && (
                        <button
                          type="button"
                          onClick={() => onNavigate(q.moduleRef)}
                          className="inline-flex items-center gap-1 text-xs font-semibold text-sky-700 hover:text-[#0B1F3A] whitespace-nowrap shrink-0 self-start sm:self-center cursor-pointer"
                        >
                          <span>Review {getNavItem(q.moduleRef).shortLabel}</span>
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      )}

      <ModuleFooterNav
        prevId="simulation"
        nextId="references"
        currentCompleted={isCompleted}
        onToggleComplete={onToggleComplete}
        onNavigate={onNavigate}
      />
    </div>
  );
}
