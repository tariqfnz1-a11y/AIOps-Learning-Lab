import { useCallback, useEffect, useRef, useState } from 'react';
import { AppShell } from './components/layout/AppShell';
import { NAV_ITEMS, getNavItem } from './data/curriculum';
import { HomePage } from './pages/HomePage';
import { Module1Fundamentals } from './pages/Module1Fundamentals';
import { Module2HowItWorks } from './pages/Module2HowItWorks';
import { Module3Maturity } from './pages/Module3Maturity';
import { Module4Types } from './pages/Module4Types';
import { Module5Benefits } from './pages/Module5Benefits';
import { Module6Implementation } from './pages/Module6Implementation';
import { Module7GeminiAssist } from './pages/Module7GeminiAssist';
import { Module8CloudArchitecture } from './pages/Module8CloudArchitecture';
import { Module9Simulation } from './pages/Module9Simulation';
import { Module10Assessment } from './pages/Module10Assessment';
import { ReferencesPage } from './pages/ReferencesPage';
import {
  LearningProgressState,
  NavRouteId,
  QuizResultRecord,
  SimulationResultRecord,
  StageKey,
} from './types/aiops';
import {
  DEFAULT_PROGRESS,
  clearProgress,
  isStorageAvailable,
  loadProgress,
  saveProgress,
} from './utils/storage';

const VALID_ROUTES = new Set<NavRouteId>(NAV_ITEMS.map((item) => item.id));

function parseRouteFromHash(hash: string): NavRouteId | null {
  const cleaned = hash.replace(/^#\/?/, '').trim();
  if (!cleaned) return 'home';
  return VALID_ROUTES.has(cleaned as NavRouteId) ? (cleaned as NavRouteId) : null;
}

function getInitialRouteFromHash(): NavRouteId {
  if (typeof window === 'undefined') return 'home';
  return parseRouteFromHash(window.location.hash) ?? 'home';
}

export default function App() {
  const [storageReady] = useState<boolean>(() =>
    typeof window !== 'undefined' ? isStorageAvailable() : false
  );
  const [progress, setProgress] = useState<LearningProgressState>(() => loadProgress());
  const [activeRoute, setActiveRoute] = useState<NavRouteId>(() =>
    getInitialRouteFromHash()
  );
  const [module2InitialStage, setModule2InitialStage] = useState<StageKey>('observe');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const showToast = useCallback((message: string) => {
    setToastMessage(message);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
      toastTimerRef.current = null;
    }, 3200);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  // Keep hash navigation compatible with browser Back/Forward on GitHub Pages
  useEffect(() => {
    const syncRoute = () => {
      const nextRoute = parseRouteFromHash(window.location.hash);
      if (nextRoute !== null) {
        setActiveRoute(nextRoute);
        window.scrollTo({ top: 0, behavior: 'auto' });
      }
    };
    window.addEventListener('hashchange', syncRoute);
    window.addEventListener('popstate', syncRoute);
    return () => {
      window.removeEventListener('hashchange', syncRoute);
      window.removeEventListener('popstate', syncRoute);
    };
  }, []);

  const persist = useCallback((next: LearningProgressState) => {
    setProgress(next);
    saveProgress(next);
  }, []);

  const handleNavigate = useCallback(
    (route: NavRouteId, initialStage?: StageKey) => {
      if (route === 'how-it-works' && initialStage) {
        setModule2InitialStage(initialStage);
      }
      setActiveRoute(route);
      if (typeof window !== 'undefined') {
        const targetHash = route === 'home' ? '' : `#/${route}`;
        if (window.location.hash !== targetHash) {
          window.history.pushState(null, '', targetHash || window.location.pathname + window.location.search);
        }
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
      setProgress((prev) => {
        const updated = { ...prev, lastVisitedRoute: route };
        saveProgress(updated);
        return updated;
      });
    },
    []
  );

  const handleToggleModuleComplete = useCallback(
    (id: NavRouteId) => {
      setProgress((prev) => {
        const alreadyDone = prev.completedModules.includes(id);
        const completedModules = alreadyDone
          ? prev.completedModules.filter((m) => m !== id)
          : [...prev.completedModules, id];
        const lastCompletedModule = alreadyDone
          ? prev.lastCompletedModule === id
            ? completedModules[completedModules.length - 1] ?? null
            : prev.lastCompletedModule
          : id;

        const next: LearningProgressState = {
          ...prev,
          completedModules,
          lastCompletedModule,
        };
        saveProgress(next);
        const item = getNavItem(id);
        showToast(
          alreadyDone
            ? `Unmarked "${item.label}" as complete.`
            : `Completed "${item.label}". Progress saved locally.`
        );
        return next;
      });
    },
    [showToast]
  );

  const handleSaveQuizResult = useCallback(
    (record: QuizResultRecord) => {
      setProgress((prev) => {
        const completedModules = prev.completedModules.includes('assessment')
          ? prev.completedModules
          : [...prev.completedModules, 'assessment' as NavRouteId];
        const next: LearningProgressState = {
          ...prev,
          completedModules,
          lastCompletedModule: 'assessment',
          quizResult: record,
          bestQuizPercentage:
            prev.bestQuizPercentage === null
              ? record.percentage
              : Math.max(prev.bestQuizPercentage, record.percentage),
        };
        saveProgress(next);
        return next;
      });
      showToast(`Assessment saved: ${record.percentage}% (${record.category}).`);
    },
    [showToast]
  );

  const handleSaveSimulationResult = useCallback(
    (record: SimulationResultRecord) => {
      setProgress((prev) => {
        const completedModules = prev.completedModules.includes('simulation')
          ? prev.completedModules
          : [...prev.completedModules, 'simulation' as NavRouteId];
        const next: LearningProgressState = {
          ...prev,
          completedModules,
          lastCompletedModule: 'simulation',
          simulationResult: record,
        };
        saveProgress(next);
        return next;
      });
      showToast(`Simulation score saved: ${record.score}/${record.maxScore}.`);
    },
    [showToast]
  );

  const handleResetProgress = useCallback(() => {
    clearProgress();
    persist({ ...DEFAULT_PROGRESS });
    showToast('All local learning progress has been reset.');
  }, [persist, showToast]);

  const isCurrentCompleted = progress.completedModules.includes(activeRoute);

  const renderPage = () => {
    switch (activeRoute) {
      case 'home':
        return (
          <HomePage
            progress={progress}
            storageAvailable={storageReady}
            onNavigate={handleNavigate}
            onToggleComplete={handleToggleModuleComplete}
            onResetProgress={handleResetProgress}
          />
        );
      case 'fundamentals':
        return (
          <Module1Fundamentals
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('fundamentals')}
            onNavigate={handleNavigate}
          />
        );
      case 'how-it-works':
        return (
          <Module2HowItWorks
            key={module2InitialStage}
            initialStage={module2InitialStage}
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('how-it-works')}
            onNavigate={handleNavigate}
          />
        );
      case 'maturity':
        return (
          <Module3Maturity
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('maturity')}
            onNavigate={handleNavigate}
          />
        );
      case 'types':
        return (
          <Module4Types
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('types')}
            onNavigate={handleNavigate}
          />
        );
      case 'benefits':
        return (
          <Module5Benefits
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('benefits')}
            onNavigate={handleNavigate}
          />
        );
      case 'implementation':
        return (
          <Module6Implementation
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('implementation')}
            onNavigate={handleNavigate}
          />
        );
      case 'gemini-assist':
        return (
          <Module7GeminiAssist
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('gemini-assist')}
            onNavigate={handleNavigate}
          />
        );
      case 'cloud-architecture':
        return (
          <Module8CloudArchitecture
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('cloud-architecture')}
            onNavigate={handleNavigate}
          />
        );
      case 'simulation':
        return (
          <Module9Simulation
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('simulation')}
            onNavigate={handleNavigate}
            onSaveSimulationResult={handleSaveSimulationResult}
          />
        );
      case 'assessment':
        return (
          <Module10Assessment
            isCompleted={isCurrentCompleted}
            onToggleComplete={() => handleToggleModuleComplete('assessment')}
            onNavigate={handleNavigate}
            onSaveQuizResult={handleSaveQuizResult}
          />
        );
      case 'references':
        return <ReferencesPage onNavigate={handleNavigate} />;
      default:
        return (
          <HomePage
            progress={progress}
            storageAvailable={storageReady}
            onNavigate={handleNavigate}
            onToggleComplete={handleToggleModuleComplete}
            onResetProgress={handleResetProgress}
          />
        );
    }
  };

  return (
    <AppShell
      activeRoute={activeRoute}
      completedModules={progress.completedModules}
      toastMessage={toastMessage}
      onDismissToast={() => setToastMessage(null)}
      onNavigate={(route) => handleNavigate(route)}
    >
      {renderPage()}
    </AppShell>
  );
}
