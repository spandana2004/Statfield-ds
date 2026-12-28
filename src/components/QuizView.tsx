import { ArrowRight, CheckCircle2, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useState } from 'react';
import {
  buildDailyQuizQuestions,
  CHAPTER_MAP,
  CHAPTERS,
  getQuestionsByChapter,
  getQuestionsByTopic,
  getTodayDateKey,
  TOPIC_MAP,
} from '../data/curriculum';
import type {
  ChapterId,
  QuizAttemptRecord,
  QuizQuestion,
  UserProfileRecord,
} from '../types/study';
import { MathFormula } from './MathText';

interface QuizViewProps {
  profile: UserProfileRecord;
  quizAttempts: QuizAttemptRecord[];
  autoStartDaily: boolean;
  initialTopicId: string | null;
  onClearAutoStart: () => void;
  onCompleteQuiz: (input: {
    mode: 'daily' | 'chapter' | 'topic';
    scopeLabel: string;
    score: number;
    total: number;
    weakTopicIds: string[];
    perTopicAccuracy: Record<string, number>;
  }) => void;
  onOpenTopic: (topicId: string) => void;
}

type DrillLength = 10 | 20 | 'all';

function shuffleQuestions<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

interface ActiveSession {
  mode: 'daily' | 'chapter' | 'topic';
  scopeId?: string;
  scopeLabel: string;
  questions: QuizQuestion[];
  currentIndex: number;
  selectedOption: number | null;
  answers: { questionId: string; topicId: string; selected: number; correct: boolean }[];
  finished: boolean;
}

export function QuizView({
  profile,
  quizAttempts,
  autoStartDaily,
  initialTopicId,
  onClearAutoStart,
  onCompleteQuiz,
  onOpenTopic,
}: QuizViewProps) {
  const todayKey = getTodayDateKey();
  const dailyDoneToday = profile.lastDailyQuizDate === todayKey;
  const [session, setSession] = useState<ActiveSession | null>(null);
  const [drillLength, setDrillLength] = useState<DrillLength>(10);

  const startDaily = () => {
    setSession({
      mode: 'daily',
      scopeLabel: `Daily Quiz · ${todayKey}`,
      questions: buildDailyQuizQuestions(todayKey, 10),
      currentIndex: 0,
      selectedOption: null,
      answers: [],
      finished: false,
    });
  };

  const startChapter = (chapterId: ChapterId, length: DrillLength = drillLength) => {
    const ch = CHAPTER_MAP[chapterId];
    const pool = shuffleQuestions(getQuestionsByChapter(chapterId));
    const questions = length === 'all' ? pool : pool.slice(0, length);
    setSession({
      mode: 'chapter',
      scopeId: chapterId,
      scopeLabel: `${ch.number}. ${ch.shortTitle}`,
      questions,
      currentIndex: 0,
      selectedOption: null,
      answers: [],
      finished: false,
    });
  };

  const startTopic = (topicId: string, length: DrillLength = drillLength) => {
    const t = TOPIC_MAP[topicId];
    if (!t) return;
    const pool = shuffleQuestions(getQuestionsByTopic(topicId));
    if (pool.length === 0) return;
    const questions = length === 'all' ? pool : pool.slice(0, length);
    setSession({
      mode: 'topic',
      scopeId: topicId,
      scopeLabel: t.title,
      questions,
      currentIndex: 0,
      selectedOption: null,
      answers: [],
      finished: false,
    });
  };

  useEffect(() => {
    if (initialTopicId) {
      startTopic(initialTopicId, drillLength);
      onClearAutoStart();
    } else if (autoStartDaily) {
      startDaily();
      onClearAutoStart();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [autoStartDaily, initialTopicId, onClearAutoStart]);

  const submitAnswer = (optionIdx: number) => {
    if (!session || session.selectedOption !== null) return;
    const q = session.questions[session.currentIndex];
    const isCorrect = optionIdx === q.correctIndex;
    setSession({
      ...session,
      selectedOption: optionIdx,
      answers: [
        ...session.answers,
        { questionId: q.id, topicId: q.topicId, selected: optionIdx, correct: isCorrect },
      ],
    });
  };

  const nextQuestion = () => {
    if (!session) return;
    if (session.currentIndex + 1 < session.questions.length) {
      setSession({
        ...session,
        currentIndex: session.currentIndex + 1,
        selectedOption: null,
      });
    } else {
      const score = session.answers.filter((a) => a.correct).length;
      const total = session.questions.length;
      const weakTopicIds = session.answers.filter((a) => !a.correct).map((a) => a.topicId);

      const perTopicCounts: Record<string, { right: number; total: number }> = {};
      for (const a of session.answers) {
        if (!perTopicCounts[a.topicId]) perTopicCounts[a.topicId] = { right: 0, total: 0 };
        perTopicCounts[a.topicId].total += 1;
        if (a.correct) perTopicCounts[a.topicId].right += 1;
      }
      const perTopicAccuracy: Record<string, number> = {};
      for (const [tid, c] of Object.entries(perTopicCounts)) {
        perTopicAccuracy[tid] = Math.round((c.right / c.total) * 100);
      }

      onCompleteQuiz({
        mode: session.mode,
        scopeLabel: session.scopeLabel,
        score,
        total,
        weakTopicIds,
        perTopicAccuracy,
      });
      setSession({ ...session, finished: true });
    }
  };

  // Active question screen
  if (session && !session.finished) {
    const q = session.questions[session.currentIndex];
    const answered = session.selectedOption !== null;
    const ch = CHAPTER_MAP[q.chapterId];
    const pct = Math.round(((session.currentIndex + (answered ? 1 : 0)) / session.questions.length) * 100);

    return (
      <div className="max-w-3xl mx-auto space-y-6">
        <div className="flex items-center justify-between text-xs text-[#596273] dark:text-[#94a3b8]">
          <button
            type="button"
            onClick={() => setSession(null)}
            className="hover:text-[#111827] dark:hover:text-[#f8fafc] font-medium"
          >
            Exit quiz
          </button>
          <span className="tabular-nums">
            {session.scopeLabel} · Question {session.currentIndex + 1} / {session.questions.length}
          </span>
        </div>

        <div className="h-1.5 w-full rounded-full bg-[#e6eaf0] dark:bg-[#1f2d42] overflow-hidden">
          <div
            className="h-full rounded-full bg-[#0369a1] dark:bg-[#38bdf8] transition-all duration-200"
            style={{ width: `${pct}%` }}
          />
        </div>

        <div className="rounded-2xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] p-6 sm:p-10 space-y-6">
          <div className="text-xs text-[#596273] dark:text-[#94a3b8]">
            {ch.number}. {ch.title} · {q.difficulty}
          </div>

          <h2 className="font-display text-xl sm:text-2xl font-semibold leading-snug text-[#111827] dark:text-[#f8fafc]">
            {q.prompt}
          </h2>

          {q.promptLatex && (
            <div className="py-2 overflow-x-auto">
              <MathFormula latex={q.promptLatex} display />
            </div>
          )}

          <div className="space-y-2.5">
            {q.options.map((opt, idx) => {
              const isSelected = session.selectedOption === idx;
              const isRight = idx === q.correctIndex;
              let rowClass =
                'border-[#e2e6ec] dark:border-[#243248] bg-white dark:bg-[#0f172a] hover:border-[#0369a1]/50 text-[#111827] dark:text-[#f1f5f9]';

              if (answered) {
                if (isRight) {
                  rowClass =
                    'border-[#047857] bg-[#ecfdf5] dark:bg-[#064e3b]/30 text-[#064e3b] dark:text-[#6ee7b7]';
                } else if (isSelected && !isRight) {
                  rowClass =
                    'border-[#be123c] bg-[#fff1f2] dark:bg-[#4c0519]/40 text-[#9f1239] dark:text-[#fda4af]';
                } else {
                  rowClass =
                    'border-[#e2e6ec] dark:border-[#1f2d42] bg-[#f8fafc] dark:bg-[#0f172a]/50 text-[#6b7280] dark:text-[#64748b]';
                }
              }

              return (
                <button
                  key={idx}
                  type="button"
                  disabled={answered}
                  onClick={() => submitAnswer(idx)}
                  className={`w-full text-left px-4 py-3.5 rounded-xl border text-sm leading-relaxed flex items-center justify-between gap-3 transition-colors ${rowClass}`}
                >
                  <span className="flex items-start gap-3">
                    <span className="font-mono text-xs mt-0.5 opacity-70">{String.fromCharCode(65 + idx)}.</span>
                    <span>{opt}</span>
                  </span>
                  {answered && isRight && <CheckCircle2 className="w-4 h-4 shrink-0" />}
                  {answered && isSelected && !isRight && <XCircle className="w-4 h-4 shrink-0" />}
                </button>
              );
            })}
          </div>

          {answered && (
            <div className="pt-4 border-t border-[#e2e6ec] dark:border-[#1f2d42] space-y-4">
              <div className="text-sm leading-relaxed text-[#374151] dark:text-[#cbd5e1]">
                <strong className="text-[#111827] dark:text-[#f8fafc]">
                  {session.selectedOption === q.correctIndex ? 'Correct. ' : 'Not quite. '}
                </strong>
                {q.explanation}
              </div>
              <div className="flex flex-wrap items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => onOpenTopic(q.topicId)}
                  className="text-xs font-medium text-[#4b5563] dark:text-[#94a3b8] hover:text-[#0369a1] dark:hover:text-[#38bdf8]"
                >
                  Review topic: {TOPIC_MAP[q.topicId]?.title}
                </button>
                <button
                  type="button"
                  onClick={nextQuestion}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] dark:bg-[#0ea5e9] dark:text-[#0b1120] transition-colors"
                >
                  {session.currentIndex + 1 === session.questions.length ? 'Finish & view results' : 'Next question'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    );
  }

  // Results summary screen
  if (session && session.finished) {
    const score = session.answers.filter((a) => a.correct).length;
    const total = session.questions.length;
    const accuracy = Math.round((score / total) * 100);
    const missedTopicIds = Array.from(new Set(session.answers.filter((a) => !a.correct).map((a) => a.topicId)));

    return (
      <div className="max-w-3xl mx-auto space-y-8">
        <div className="rounded-2xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] p-8 sm:p-10 space-y-6">
          <div className="text-xs text-[#596273] dark:text-[#94a3b8]">{session.scopeLabel}</div>
          <div className="flex flex-col sm:flex-row sm:items-baseline gap-4">
            <div className="font-display text-5xl font-semibold text-[#111827] dark:text-[#f8fafc] tabular-nums">
              {accuracy}%
            </div>
            <div className="text-base text-[#4b5563] dark:text-[#94a3b8] tabular-nums">
              {score} of {total} answered correctly
              {session.mode === 'daily' && ` · ${profile.streakCount} day streak`}
            </div>
          </div>

          {missedTopicIds.length > 0 ? (
            <div className="pt-4 border-t border-[#e2e6ec] dark:border-[#1f2d42] space-y-3">
              <h3 className="text-sm font-semibold text-[#111827] dark:text-[#f8fafc]">
                Topics to revisit from this quiz
              </h3>
              <div className="divide-y divide-[#e2e6ec] dark:divide-[#1f2d42]">
                {missedTopicIds.map((tid) => {
                  const t = TOPIC_MAP[tid];
                  if (!t) return null;
                  return (
                    <button
                      key={tid}
                      type="button"
                      onClick={() => onOpenTopic(tid)}
                      className="w-full py-3 flex items-center justify-between text-left text-sm hover:text-[#0369a1] dark:hover:text-[#38bdf8]"
                    >
                      <span>{t.title}</span>
                      <ArrowRight className="w-4 h-4 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </div>
          ) : (
            <p className="text-sm text-[#047857] dark:text-[#34d399]">
              Clean sweep—every question answered correctly.
            </p>
          )}

          <div className="flex flex-wrap gap-3 pt-2">
            <button
              type="button"
              onClick={() => setSession(null)}
              className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] transition-colors"
            >
              Back to quizzes
            </button>
            <button
              type="button"
              onClick={() => {
                if (session.mode === 'topic' && session.scopeId) {
                  startTopic(session.scopeId);
                } else if (session.mode === 'chapter' && session.scopeId) {
                  startChapter(session.scopeId as ChapterId);
                } else {
                  startDaily();
                }
              }}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg border border-[#d1d7e0] dark:border-[#2a3950] text-[#111827] dark:text-[#f1f5f9] hover:bg-[#f1f4f8] dark:hover:bg-[#1a263b] transition-colors"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              {session.mode === 'daily' ? 'Retake daily set' : 'Draw another set'}
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Quiz Hub Landing
  return (
    <div className="space-y-12">
      <div>
        <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] dark:text-[#f8fafc]">
          Daily Quiz &amp; Drills
        </h1>
        <p className="text-sm text-[#596273] dark:text-[#94a3b8] mt-1.5">
          Practice realistic technical interview questions with immediate explanations and automatic topic mastery updates.
        </p>
      </div>

      {/* Featured Daily Quiz Banner */}
      <section className="rounded-2xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] p-6 sm:p-8 flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-2 max-w-xl">
          <div className="text-xs font-medium text-[#0369a1] dark:text-[#38bdf8]">
            Today’s set · {todayKey} · {dailyDoneToday ? 'Completed today' : 'Not completed yet'}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111827] dark:text-[#f8fafc]">
            10-Question Daily Interview Warmup
          </h2>
          <p className="text-sm leading-relaxed text-[#4b5563] dark:text-[#94a3b8]">
            Balanced deterministically across all 7 chapters so every day keeps foundations, math, metrics, deep learning, and MLOps sharp. Current streak: {profile.streakCount} {profile.streakCount === 1 ? 'day' : 'days'}.
          </p>
        </div>

        <button
          type="button"
          onClick={startDaily}
          className="inline-flex items-center justify-center gap-2 px-6 py-3 text-sm font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] dark:bg-[#0ea5e9] dark:text-[#0b1120] transition-colors whitespace-nowrap shrink-0"
        >
          {dailyDoneToday ? 'Practice again' : 'Start daily quiz'}
          <ArrowRight className="w-4 h-4" />
        </button>
      </section>

      {/* Chapter Drills */}
      <section className="space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
          <h2 className="font-display text-2xl font-semibold text-[#111827] dark:text-[#f8fafc]">
            Focused Chapter Drills
          </h2>
          <div className="flex items-center gap-4 text-xs text-[#596273] dark:text-[#94a3b8]">
            <span>Drill length:</span>
            {([10, 20, 'all'] as const).map((len) => {
              const active = drillLength === len;
              return (
                <button
                  key={String(len)}
                  type="button"
                  onClick={() => setDrillLength(len)}
                  className={`pb-0.5 border-b transition-colors tabular-nums ${
                    active
                      ? 'border-[#0369a1] dark:border-[#38bdf8] text-[#111827] dark:text-[#f8fafc] font-semibold'
                      : 'border-transparent hover:text-[#111827] dark:hover:text-[#f8fafc]'
                  }`}
                >
                  {len === 'all' ? 'All' : len}
                </button>
              );
            })}
          </div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {CHAPTERS.map((ch) => {
            const count = getQuestionsByChapter(ch.id).length;
            return (
              <button
                key={ch.id}
                type="button"
                onClick={() => startChapter(ch.id)}
                className="text-left p-5 rounded-xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] hover:border-[#0369a1]/50 transition-colors flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="text-xs text-[#596273] dark:text-[#94a3b8] mb-1 tabular-nums">
                    {ch.number} · {count} questions
                  </div>
                  <div className="font-display text-lg font-semibold text-[#111827] dark:text-[#f8fafc]">
                    {ch.title}
                  </div>
                </div>
                <span className="inline-flex items-center gap-1 text-xs font-medium text-[#0369a1] dark:text-[#38bdf8]">
                  Start {drillLength === 'all' ? `all ${count}` : `${Math.min(drillLength, count)}`} <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Recent Quiz History */}
      {quizAttempts.length > 0 && (
        <section className="space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#111827] dark:text-[#f8fafc]">
            Recent History
          </h2>
          <div className="rounded-xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] overflow-x-auto">
            <table className="w-full text-sm border-collapse min-w-[480px]">
              <thead>
                <tr className="border-b border-[#e2e6ec] dark:border-[#1f2d42] text-xs text-[#596273] dark:text-[#94a3b8]">
                  <th className="text-left px-5 py-3 font-medium">Date</th>
                  <th className="text-left px-5 py-3 font-medium">Session</th>
                  <th className="text-right px-5 py-3 font-medium">Score</th>
                  <th className="text-right px-5 py-3 font-medium">Accuracy</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#e2e6ec] dark:divide-[#1f2d42] tabular-nums">
                {quizAttempts.slice(0, 12).map((a) => (
                  <tr key={a.id}>
                    <td className="px-5 py-3 text-xs font-mono text-[#596273] dark:text-[#94a3b8]">{a.dateKey}</td>
                    <td className="px-5 py-3 font-medium text-[#111827] dark:text-[#f8fafc]">{a.scopeLabel}</td>
                    <td className="px-5 py-3 text-right font-mono text-[#374151] dark:text-[#cbd5e1]">
                      {a.score}/{a.total}
                    </td>
                    <td
                      className={`px-5 py-3 text-right font-mono font-medium ${
                        a.accuracy >= 80
                          ? 'text-[#047857] dark:text-[#34d399]'
                          : a.accuracy >= 60
                          ? 'text-[#b45309] dark:text-[#fbbf24]'
                          : 'text-[#be123c] dark:text-[#fb7185]'
                      }`}
                    >
                      {a.accuracy}%
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      )}
    </div>
  );
}
