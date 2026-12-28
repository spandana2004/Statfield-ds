import { ArrowRight, BookOpen, CheckCircle2, Layers, Target } from 'lucide-react';
import { CHAPTERS, FLASHCARDS, getTodayDateKey, getTopicsByChapter, QUIZ_QUESTIONS, TOPICS } from '../data/curriculum';
import type {
  ChapterId,
  FlashcardStateRecord,
  QuizAttemptRecord,
  TopicProgressRecord,
  UserProfileRecord,
} from '../types/study';

interface OverviewViewProps {
  profile: UserProfileRecord;
  topicProgress: Record<string, TopicProgressRecord>;
  flashcardStates: Record<string, FlashcardStateRecord>;
  quizAttempts: QuizAttemptRecord[];
  onStartDailyQuiz: () => void;
  onOpenTopics: (chapterId?: ChapterId | 'all') => void;
  onOpenTopic: (topicId: string) => void;
  onOpenFlashcards: (chapterId?: ChapterId | 'all') => void;
}

export function OverviewView({
  profile,
  topicProgress,
  flashcardStates,
  quizAttempts,
  onStartDailyQuiz,
  onOpenTopics,
  onOpenTopic,
  onOpenFlashcards,
}: OverviewViewProps) {
  const todayKey = getTodayDateKey();
  const dailyCompleted = profile.lastDailyQuizDate === todayKey;

  const masteredTopics = TOPICS.filter((t) => topicProgress[t.id]?.status === 'mastered').length;
  const readTopics = TOPICS.filter((t) => topicProgress[t.id]?.readComplete).length;

  const dueCardsCount = FLASHCARDS.filter((c) => {
    const st = flashcardStates[c.id];
    return !st || st.nextReviewDate <= todayKey;
  }).length;
  const masteredCardsCount = FLASHCARDS.filter((c) => {
    const st = flashcardStates[c.id];
    return st && st.repetitions >= 2 && st.intervalDays >= 6;
  }).length;

  const avgQuizAccuracy =
    quizAttempts.length > 0
      ? Math.round(quizAttempts.reduce((acc, a) => acc + a.accuracy, 0) / quizAttempts.length)
      : null;

  // Suggest next unstarted or reviewing topic
  const continueTopic =
    TOPICS.find((t) => topicProgress[t.id]?.status === 'reviewing') ??
    TOPICS.find((t) => !topicProgress[t.id] || topicProgress[t.id].status === 'not_started') ??
    TOPICS[0];

  const recentWeakIds = Array.from(
    new Set(quizAttempts.slice(0, 4).flatMap((a) => a.weakTopicIds))
  ).slice(0, 3);

  return (
    <div className="space-y-14">
      {/* Editorial Hero Split */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch pt-2">
        <div className="lg:col-span-6 flex flex-col justify-between py-2">
          <div>
            <p className="text-xs font-medium tracking-wide text-[#0369a1] dark:text-[#38bdf8] mb-4">
              Expanded Interview Curriculum · 7 Chapters · {TOPICS.length} Deep Guides
            </p>
            <h1 className="font-display text-[clamp(2.35rem,4.2vw,3.5rem)] leading-[1.08] font-semibold tracking-tight text-[#111827] dark:text-[#f8fafc] text-balance mb-5">
              Master data science interviews with precision.
            </h1>
            <p className="text-base leading-relaxed text-[#4b5563] dark:text-[#94a3b8] max-w-[56ch] mb-8">
              A synthesized interactive study atlas built from the expanded Data Science Interview Cheat Sheet and canonical ML texts—combining full topic notes, live math visualizers, spaced-repetition flashcards, and daily quizzes.
            </p>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={onStartDailyQuiz}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] dark:bg-[#0ea5e9] dark:text-[#0b1120] dark:hover:bg-[#38bdf8] transition-colors whitespace-nowrap"
              >
                {dailyCompleted ? 'Review today’s quiz' : 'Start daily quiz'}
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => onOpenTopic(continueTopic.id)}
                className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-lg border border-[#d1d7e0] dark:border-[#2a3950] text-[#111827] dark:text-[#f1f5f9] bg-white dark:bg-[#111827] hover:bg-[#f1f4f8] dark:hover:bg-[#1a263b] transition-colors whitespace-nowrap"
              >
                Resume: {continueTopic.title.split(':')[0].split(',')[0].slice(0, 26)}
              </button>
            </div>
          </div>

          <div className="pt-8 mt-8 border-t border-[#e2e6ec] dark:border-[#1f2d42] flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#596273] dark:text-[#94a3b8]">
            <span>{FLASHCARDS.length} flashcards</span>
            <span aria-hidden="true">·</span>
            <span>{QUIZ_QUESTIONS.length} quiz questions</span>
            <span aria-hidden="true">·</span>
            <span>6 live math visualizers</span>
          </div>
        </div>

        <div className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-[#e2e6ec] dark:border-[#1f2d42] bg-[#eceff3] dark:bg-[#131d2f] min-h-[260px] lg:min-h-[380px]">
          <img
            src="/src/assets/images/hero_atlas_manifold_1798436239080.jpg"
            alt="Three-dimensional statistical loss landscape manifold contour illustration"
            referrerPolicy="no-referrer"
            className="w-full h-full object-cover"
          />
        </div>
      </section>

      {/* 4-Column Mastery Strip */}
      <section aria-label="Study progress summary" className="grid grid-cols-2 lg:grid-cols-4 border-y border-[#e2e6ec] dark:border-[#1f2d42] divide-y lg:divide-y-0 lg:divide-x divide-[#e2e6ec] dark:divide-[#1f2d42]">
        <div className="py-6 lg:pr-8">
          <div className="flex items-center gap-2 text-xs text-[#596273] dark:text-[#94a3b8] mb-2">
            <BookOpen className="w-3.5 h-3.5" />
            <span>Topics mastered</span>
          </div>
          <div className="font-display text-3xl font-semibold text-[#111827] dark:text-[#f8fafc] tabular-nums">
            {masteredTopics}<span className="text-lg font-normal text-[#596273] dark:text-[#94a3b8]"> / {TOPICS.length}</span>
          </div>
          <p className="text-xs text-[#596273] dark:text-[#94a3b8] mt-1 tabular-nums">{readTopics} guides read</p>
        </div>

        <div className="py-6 pl-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#596273] dark:text-[#94a3b8] mb-2">
            <Layers className="w-3.5 h-3.5" />
            <span>Flashcard queue</span>
          </div>
          <div className="font-display text-3xl font-semibold text-[#111827] dark:text-[#f8fafc] tabular-nums">
            {dueCardsCount}<span className="text-lg font-normal text-[#596273] dark:text-[#94a3b8]"> due</span>
          </div>
          <p className="text-xs text-[#596273] dark:text-[#94a3b8] mt-1 tabular-nums">{masteredCardsCount} mastered via SM-2</p>
        </div>

        <div className="py-6 lg:px-8">
          <div className="flex items-center gap-2 text-xs text-[#596273] dark:text-[#94a3b8] mb-2">
            <CheckCircle2 className="w-3.5 h-3.5" />
            <span>Daily quiz streak</span>
          </div>
          <div className="font-display text-3xl font-semibold text-[#111827] dark:text-[#f8fafc] tabular-nums">
            {profile.streakCount}<span className="text-lg font-normal text-[#596273] dark:text-[#94a3b8]"> {profile.streakCount === 1 ? 'day' : 'days'}</span>
          </div>
          <p className="text-xs text-[#596273] dark:text-[#94a3b8] mt-1 tabular-nums">
            {dailyCompleted ? 'Done today' : 'Pending today'} · Best {profile.bestStreak}
          </p>
        </div>

        <div className="py-6 pl-6 lg:pl-8">
          <div className="flex items-center gap-2 text-xs text-[#596273] dark:text-[#94a3b8] mb-2">
            <Target className="w-3.5 h-3.5" />
            <span>Quiz accuracy</span>
          </div>
          <div className="font-display text-3xl font-semibold text-[#111827] dark:text-[#f8fafc] tabular-nums">
            {avgQuizAccuracy !== null ? `${avgQuizAccuracy}%` : '—'}
          </div>
          <p className="text-xs text-[#596273] dark:text-[#94a3b8] mt-1 tabular-nums">
            {profile.totalQuizzesTaken} {profile.totalQuizzesTaken === 1 ? 'quiz' : 'quizzes'} completed
          </p>
        </div>
      </section>

      {/* Curriculum Chapter Index */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-[#111827] dark:text-[#f8fafc]">
              Curriculum Chapters
            </h2>
            <p className="text-sm text-[#596273] dark:text-[#94a3b8] mt-1.5">
              Chapters 01–05 follow the expanded cheat sheet; 06–07 add statistics, Transformers, and MLOps depth.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onOpenTopics('all')}
            className="text-sm font-medium text-[#0369a1] dark:text-[#38bdf8] hover:underline underline-offset-4 whitespace-nowrap self-start sm:self-auto"
          >
            Browse all {TOPICS.length} topics
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CHAPTERS.map((chapter) => {
            const chTopics = getTopicsByChapter(chapter.id);
            const chMastered = chTopics.filter((t) => topicProgress[t.id]?.status === 'mastered').length;
            const chRead = chTopics.filter((t) => topicProgress[t.id]?.readComplete).length;
            const pct = chTopics.length > 0 ? Math.round(((chMastered + (chRead - chMastered) * 0.45) / chTopics.length) * 100) : 0;

            return (
              <div
                key={chapter.id}
                className="group flex flex-col justify-between bg-white dark:bg-[#111827] border border-[#e2e6ec] dark:border-[#1f2d42] rounded-xl p-6 hover:border-[#0369a1]/50 dark:hover:border-[#38bdf8]/40 transition-colors"
              >
                <div>
                  {chapter.image && (
                    <div className="h-32 -mx-6 -mt-6 mb-5 overflow-hidden rounded-t-xl border-b border-[#e2e6ec] dark:border-[#1f2d42] bg-[#eceff3] dark:bg-[#162033]">
                      <img
                        src={chapter.image}
                        alt={chapter.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  )}
                  <div className="text-xs text-[#596273] dark:text-[#94a3b8] mb-2">
                    <span className="font-mono">{chapter.number}</span>
                    <span aria-hidden="true" className="mx-2">·</span>
                    <span>{chapter.edition}</span>
                  </div>
                  <h3 className="font-display text-xl font-semibold text-[#111827] dark:text-[#f8fafc] leading-snug mb-2">
                    {chapter.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#4b5563] dark:text-[#94a3b8] mb-6">
                    {chapter.description}
                  </p>
                </div>

                <div>
                  <div className="flex items-center justify-between text-xs text-[#596273] dark:text-[#94a3b8] mb-2 tabular-nums">
                    <span>{chTopics.length} topics</span>
                    <span>{chMastered}/{chTopics.length} mastered</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-[#e6eaf0] dark:bg-[#1f2d42] overflow-hidden mb-5">
                    <div
                      className="h-full rounded-full bg-[#0369a1] dark:bg-[#38bdf8] transition-all duration-300"
                      style={{ width: `${Math.min(100, pct)}%` }}
                    />
                  </div>
                  <div className="flex items-center gap-4 text-xs font-medium">
                    <button
                      type="button"
                      onClick={() => onOpenTopics(chapter.id)}
                      className="inline-flex items-center gap-1 text-[#0369a1] dark:text-[#38bdf8] hover:underline underline-offset-4 whitespace-nowrap"
                    >
                      Open topics <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onOpenFlashcards(chapter.id)}
                      className="text-[#4b5563] dark:text-[#94a3b8] hover:text-[#111827] dark:hover:text-[#f1f5f9] whitespace-nowrap"
                    >
                      Flashcards
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Recent Weak Areas (only if user has missed questions) */}
      {recentWeakIds.length > 0 && (
        <section className="pt-8 border-t border-[#e2e6ec] dark:border-[#1f2d42]">
          <h2 className="font-display text-xl font-semibold text-[#111827] dark:text-[#f8fafc] mb-1">
            Recommended review from recent quizzes
          </h2>
          <p className="text-sm text-[#596273] dark:text-[#94a3b8] mb-5">
            Topics you missed most recently—revisit the notes and visualizers to lock them in.
          </p>
          <div className="divide-y divide-[#e2e6ec] dark:divide-[#1f2d42] border-y border-[#e2e6ec] dark:border-[#1f2d42]">
            {recentWeakIds.map((tid) => {
              const t = TOPICS.find((item) => item.id === tid);
              if (!t) return null;
              return (
                <button
                  key={tid}
                  type="button"
                  onClick={() => onOpenTopic(tid)}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left hover:bg-[#eef1f5] dark:hover:bg-[#131d2f] px-3 -mx-3 rounded-lg transition-colors"
                >
                  <div>
                    <div className="text-sm font-medium text-[#111827] dark:text-[#f8fafc]">{t.title}</div>
                    <div className="text-xs text-[#596273] dark:text-[#94a3b8] mt-0.5">{t.shortSummary}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-[#596273] dark:text-[#94a3b8] shrink-0" />
                </button>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
