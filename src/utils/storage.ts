import { LearningProgressState, NavRouteId } from '../types/aiops';

const STORAGE_KEY = 'aiops-learning-lab-progress-v1';

export const DEFAULT_PROGRESS: LearningProgressState = {
  completedModules: [],
  lastCompletedModule: null,
  lastVisitedRoute: 'home',
  quizResult: null,
  bestQuizPercentage: null,
  simulationResult: null,
};

export function isStorageAvailable(): boolean {
  try {
    const testKey = '__aiops_storage_test__';
    window.localStorage.setItem(testKey, '1');
    window.localStorage.removeItem(testKey);
    return true;
  } catch {
    return false;
  }
}

export function loadProgress(): LearningProgressState {
  if (typeof window === 'undefined' || !isStorageAvailable()) {
    return { ...DEFAULT_PROGRESS };
  }

  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      return { ...DEFAULT_PROGRESS };
    }
    const parsed = JSON.parse(raw) as Partial<LearningProgressState>;
    return {
      completedModules: Array.isArray(parsed.completedModules)
        ? (parsed.completedModules.filter((id) => typeof id === 'string') as NavRouteId[])
        : [],
      lastCompletedModule:
        typeof parsed.lastCompletedModule === 'string'
          ? (parsed.lastCompletedModule as NavRouteId)
          : null,
      lastVisitedRoute:
        typeof parsed.lastVisitedRoute === 'string'
          ? (parsed.lastVisitedRoute as NavRouteId)
          : 'home',
      quizResult: parsed.quizResult ?? null,
      bestQuizPercentage:
        typeof parsed.bestQuizPercentage === 'number' ? parsed.bestQuizPercentage : null,
      simulationResult: parsed.simulationResult ?? null,
    };
  } catch {
    return { ...DEFAULT_PROGRESS };
  }
}

export function saveProgress(state: LearningProgressState): boolean {
  if (typeof window === 'undefined' || !isStorageAvailable()) {
    return false;
  }
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    return false;
  }
}

export function clearProgress(): boolean {
  if (typeof window === 'undefined' || !isStorageAvailable()) {
    return false;
  }
  try {
    window.localStorage.removeItem(STORAGE_KEY);
    return true;
  } catch {
    return false;
  }
}
