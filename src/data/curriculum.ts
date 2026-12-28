import { CHAPTERS } from './chapters';
import { FLASHCARDS } from './flashcards';
import { QUIZ_QUESTIONS } from './quizQuestions';
import { TOPICS_CLASSICAL } from './topicsClassical';
import { TOPICS_EVAL_DL_MORE } from './topicsEvalDlMore';
import { TOPICS_FOUNDATIONS_PREP } from './topicsFoundationsPrep';
import type { Chapter, ChapterId, Flashcard, QuizQuestion, Topic } from '../types/study';

export { CHAPTERS, FLASHCARDS, QUIZ_QUESTIONS };

export const TOPICS: Topic[] = [
  ...TOPICS_FOUNDATIONS_PREP,
  ...TOPICS_CLASSICAL,
  ...TOPICS_EVAL_DL_MORE,
].sort((a, b) => a.order - b.order);

export const TOPIC_MAP: Record<string, Topic> = Object.fromEntries(
  TOPICS.map((t) => [t.id, t])
);

export const CHAPTER_MAP: Record<ChapterId, Chapter> = Object.fromEntries(
  CHAPTERS.map((c) => [c.id, c])
) as Record<ChapterId, Chapter>;

export function getTopicsByChapter(chapterId: ChapterId): Topic[] {
  return TOPICS.filter((t) => t.chapterId === chapterId);
}

export function getFlashcardsByTopic(topicId: string): Flashcard[] {
  return FLASHCARDS.filter((c) => c.topicId === topicId);
}

export function getFlashcardsByChapter(chapterId: ChapterId): Flashcard[] {
  return FLASHCARDS.filter((c) => c.chapterId === chapterId);
}

export function getQuestionsByTopic(topicId: string): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => q.topicId === topicId);
}

export function getQuestionsByChapter(chapterId: ChapterId): QuizQuestion[] {
  return QUIZ_QUESTIONS.filter((q) => q.chapterId === chapterId);
}

/** Deterministic daily seed string (YYYY-MM-DD in local time) */
export function getTodayDateKey(date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDateKeyOffset(daysOffset: number): string {
  const d = new Date();
  d.setDate(d.getDate() + daysOffset);
  return getTodayDateKey(d);
}

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Deterministic pseudo-random daily 10-question quiz spanning chapters */
export function buildDailyQuizQuestions(dateKey: string, count = 10): QuizQuestion[] {
  let seed = hashSeed(`statfield-daily-${dateKey}`);
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  // Pick at least 1 question per chapter first for balanced coverage
  const chosen: QuizQuestion[] = [];
  const usedIds = new Set<string>();

  for (const ch of CHAPTERS) {
    const pool = getQuestionsByChapter(ch.id);
    if (pool.length > 0 && chosen.length < count) {
      const pick = pool[Math.floor(rand() * pool.length)];
      chosen.push(pick);
      usedIds.add(pick.id);
    }
  }

  const remaining = QUIZ_QUESTIONS.filter((q) => !usedIds.has(q.id));
  while (chosen.length < count && remaining.length > 0) {
    const idx = Math.floor(rand() * remaining.length);
    chosen.push(remaining.splice(idx, 1)[0]);
  }

  // Shuffle final order deterministically
  for (let i = chosen.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [chosen[i], chosen[j]] = [chosen[j], chosen[i]];
  }
  return chosen;
}

/** Classic SM-2 spaced repetition calculation */
export function computeNextSm2(
  current: { intervalDays: number; easeFactor: number; repetitions: number } | undefined,
  rating: 1 | 2 | 3 | 4
): { intervalDays: number; easeFactor: number; repetitions: number; nextReviewDate: string } {
  const prevInterval = current?.intervalDays ?? 0;
  const prevEase = current?.easeFactor ?? 2.5;
  const prevReps = current?.repetitions ?? 0;

  let intervalDays: number;
  let repetitions: number;
  let easeFactor = prevEase;

  if (rating === 1) {
    repetitions = 0;
    intervalDays = 1;
    easeFactor = Math.max(1.3, prevEase - 0.2);
  } else if (rating === 2) {
    repetitions = prevReps;
    intervalDays = Math.max(1, prevInterval === 0 ? 1 : Math.round(prevInterval * 1.2));
    easeFactor = Math.max(1.3, prevEase - 0.14);
  } else if (rating === 3) {
    repetitions = prevReps + 1;
    if (repetitions === 1) intervalDays = 1;
    else if (repetitions === 2) intervalDays = 6;
    else intervalDays = Math.max(1, Math.round(prevInterval * easeFactor));
  } else {
    repetitions = prevReps + 1;
    easeFactor = Math.min(3.2, prevEase + 0.15);
    if (repetitions === 1) intervalDays = 4;
    else if (repetitions === 2) intervalDays = 10;
    else intervalDays = Math.max(2, Math.round(prevInterval * easeFactor * 1.3));
  }

  return {
    intervalDays,
    easeFactor: Number(easeFactor.toFixed(2)),
    repetitions,
    nextReviewDate: getDateKeyOffset(intervalDays),
  };
}
