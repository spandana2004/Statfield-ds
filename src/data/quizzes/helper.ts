import type { ChapterId, QuizQuestion } from '../../types/study';

export type QuestionDiff = 'F' | 'I' | 'A';

/** Compact tuple: [difficulty, prompt, options[4], correctIndex, explanation] */
export type CompactQuestion = [
  diff: QuestionDiff,
  prompt: string,
  options: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3,
  explanation: string,
];

const DIFF_MAP: Record<QuestionDiff, QuizQuestion['difficulty']> = {
  F: 'Foundational',
  I: 'Intermediate',
  A: 'Advanced',
};

function hashSeed(input: string): number {
  let h = 2166136261;
  for (let i = 0; i < input.length; i++) {
    h ^= input.charCodeAt(i);
    h = Math.imul(h, 16777619);
  }
  return h >>> 0;
}

/** Strip accidental markdown wrappers (**bold**, *italic*, `code`) without touching math like 1.5*IQR */
function cleanPlainText(text: string): string {
  return text
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/`([^`]+)`/g, '$1')
    .replace(/(^|[\s(—–])\*([A-Za-z][^*]*?[A-Za-z0-9!?.,:;)])\*(?=$|[\s).,;:!?—–])/g, '$1$2');
}

/** Deterministically shuffle the 4 answer choices so correct answers distribute evenly across A–D */
function shuffleOptions(
  seedKey: string,
  options: [string, string, string, string],
  correctIndex: 0 | 1 | 2 | 3
): { options: string[]; correctIndex: number } {
  let seed = hashSeed(seedKey);
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };

  const entries = options.map((text, idx) => ({
    text: cleanPlainText(text),
    isCorrect: idx === correctIndex,
  }));

  for (let i = entries.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [entries[i], entries[j]] = [entries[j], entries[i]];
  }

  return {
    options: entries.map((e) => e.text),
    correctIndex: entries.findIndex((e) => e.isCorrect),
  };
}

export function expandTopicQuestions(
  chapterId: ChapterId,
  topicId: string,
  items: CompactQuestion[]
): QuizQuestion[] {
  return items.map(([diff, prompt, options, correctIndex, explanation], idx) => {
    const id = `${topicId}-q-${String(idx + 1).padStart(2, '0')}`;
    const shuffled = shuffleOptions(`statfield-opt-${id}`, options, correctIndex);
    return {
      id,
      topicId,
      chapterId,
      difficulty: DIFF_MAP[diff],
      prompt: cleanPlainText(prompt),
      options: shuffled.options,
      correctIndex: shuffled.correctIndex,
      explanation: cleanPlainText(explanation),
    };
  });
}
