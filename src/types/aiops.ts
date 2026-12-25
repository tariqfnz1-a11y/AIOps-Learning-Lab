export type NavRouteId =
  | 'home'
  | 'fundamentals'
  | 'how-it-works'
  | 'maturity'
  | 'types'
  | 'benefits'
  | 'implementation'
  | 'gemini-assist'
  | 'cloud-architecture'
  | 'simulation'
  | 'assessment'
  | 'references';

export type StageKey = 'observe' | 'engage' | 'act';

export interface NavItem {
  id: NavRouteId;
  label: string;
  shortLabel: string;
  moduleNumber?: number;
  summary: string;
  estimatedMinutes?: number;
  group: 'overview' | 'core' | 'cloud' | 'practice' | 'resources';
}

export interface QuizResultRecord {
  score: number;
  totalPoints: number;
  percentage: number;
  category: string;
  completedAt: string;
}

export interface SimulationResultRecord {
  score: number;
  maxScore: number;
  rating: string;
  completedAt: string;
}

export interface LearningProgressState {
  completedModules: NavRouteId[];
  lastCompletedModule: NavRouteId | null;
  lastVisitedRoute: NavRouteId;
  quizResult: QuizResultRecord | null;
  bestQuizPercentage: number | null;
  simulationResult: SimulationResultRecord | null;
}

export type QuestionType = 'single' | 'multiple' | 'truefalse' | 'scenario';

export interface AssessmentQuestion {
  id: number;
  section: string;
  sectionTitle: string;
  type: QuestionType;
  prompt: string;
  context?: string;
  options: {
    id: string;
    label: string;
  }[];
  correctOptionIds: string[];
  explanation: string;
  moduleRef: NavRouteId;
}

export interface CloudServiceNode {
  id: string;
  name: string;
  layer: StageKey;
  subtitle: string;
  definition: string;
  aiopsRole: string;
  relationships: string[];
  practicalExample: string;
  schoolAnalogy: string;
  officialUrl: string;
  officialLabel: string;
  importantClarification?: string;
}
