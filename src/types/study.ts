export type ChapterId =
  | 'foundations'
  | 'data-prep'
  | 'classical-ml'
  | 'evaluation'
  | 'deep-learning'
  | 'stats-prob'
  | 'nlp-mlops';

export type VisualizerId =
  | 'bias-variance'
  | 'feature-scaling'
  | 'impurity-curves'
  | 'classification-threshold'
  | 'activation-functions'
  | 'gradient-descent';

export type MasteryStatus = 'not_started' | 'reviewing' | 'mastered';

export interface SourceRef {
  label: string;
  author?: string;
  url?: string;
  note?: string;
}

export interface ComparisonTable {
  title: string;
  headers: string[];
  rows: string[][];
}

export interface InterviewQA {
  question: string;
  answer: string;
  trap?: string;
}

export interface TopicSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  formula?: {
    latex: string;
    caption: string;
  };
  code?: {
    language: string;
    label: string;
    snippet: string;
  };
}

export interface Chapter {
  id: ChapterId;
  number: string;
  title: string;
  shortTitle: string;
  edition: 'Core module' | 'Companion module';
  description: string;
  image?: string;
}

export interface Topic {
  id: string;
  chapterId: ChapterId;
  order: number;
  title: string;
  shortSummary: string;
  plainEnglishIntro: string;
  realWorldAnalogy: {
    title: string;
    body: string;
  };
  workedExample: {
    scenario: string;
    walkthrough: string[];
  };
  readMinutes: number;
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced';
  interviewWeight: 'Essential' | 'High' | 'Targeted';
  keyTakeaway: string;
  visualizerId?: VisualizerId;
  sections: TopicSection[];
  comparison?: ComparisonTable;
  interviewTraps: string[];
  rapidFireQA: InterviewQA[];
  sources: SourceRef[];
}

export interface Flashcard {
  id: string;
  topicId: string;
  chapterId: ChapterId;
  front: string;
  frontLatex?: string;
  back: string;
  backLatex?: string;
  hint?: string;
}

export interface QuizQuestion {
  id: string;
  topicId: string;
  chapterId: ChapterId;
  difficulty: 'Foundational' | 'Intermediate' | 'Advanced';
  prompt: string;
  promptLatex?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export interface TopicProgressRecord {
  topicId: string;
  status: MasteryStatus;
  bookmarked: boolean;
  readComplete: boolean;
  bestQuizScore: number;
  attemptsCount: number;
  notes: string;
  updatedAtMs: number;
}

export interface FlashcardStateRecord {
  cardId: string;
  topicId: string;
  intervalDays: number;
  easeFactor: number;
  repetitions: number;
  nextReviewDate: string; // YYYY-MM-DD
  lastRating: 1 | 2 | 3 | 4; // 1 Again, 2 Hard, 3 Good, 4 Easy
  updatedAtMs: number;
}

export interface QuizAttemptRecord {
  id: string;
  mode: 'daily' | 'chapter' | 'topic';
  dateKey: string;
  scopeLabel: string;
  score: number;
  total: number;
  accuracy: number;
  weakTopicIds: string[];
  completedAtMs: number;
}

export interface UserProfileRecord {
  displayName: string;
  streakCount: number;
  bestStreak: number;
  lastDailyQuizDate: string;
  totalQuizzesTaken: number;
  themePreference: 'light' | 'dark';
}
