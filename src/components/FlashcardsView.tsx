import { ArrowRight, RotateCcw } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import {
  CHAPTER_MAP,
  CHAPTERS,
  computeNextSm2,
  FLASHCARDS,
  getTodayDateKey,
  TOPIC_MAP,
} from '../data/curriculum';
import type { ChapterId, FlashcardStateRecord } from '../types/study';
import { MathFormula } from './MathText';

interface FlashcardsViewProps {
  initialChapter: ChapterId | 'all';
  initialTopicId: string | null;
  flashcardStates: Record<string, FlashcardStateRecord>;
  onRateCard: (cardId: string, topicId: string, rating: 1 | 2 | 3 | 4) => void;
  onOpenTopic: (topicId: string) => void;
}

type QueueMode = 'due' | 'all' | 'struggling';

export function FlashcardsView({
  initialChapter,
  initialTopicId,
  flashcardStates,
  onRateCard,
  onOpenTopic,
}: FlashcardsViewProps) {
  const todayKey = getTodayDateKey();
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>(initialChapter);
  const [topicFilter, setTopicFilter] = useState<string | null>(initialTopicId);
  const [queueMode, setQueueMode] = useState<QueueMode>(initialTopicId ? 'all' : 'due');

  const [flipped, setFlipped] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const [sessionReviewed, setSessionReviewed] = useState<string[]>([]);
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    setChapterFilter(initialChapter);
    setTopicFilter(initialTopicId);
    setQueueMode(initialTopicId ? 'all' : 'due');
    setSessionReviewed([]);
    setCurrentIndex(0);
    setFlipped(false);
    setShowHint(false);
  }, [initialChapter, initialTopicId]);

  const deck = useMemo(() => {
    return FLASHCARDS.filter((card) => {
      if (topicFilter && card.topicId !== topicFilter) return false;
      if (!topicFilter && chapterFilter !== 'all' && card.chapterId !== chapterFilter) return false;
      const st = flashcardStates[card.id];
      if (queueMode === 'due') {
        if (sessionReviewed.includes(card.id)) return false;
        return !st || st.nextReviewDate <= todayKey;
      }
      if (queueMode === 'struggling') {
        return st && (st.lastRating <= 2 || st.easeFactor < 2.35);
      }
      return true;
    });
  }, [chapterFilter, topicFilter, queueMode, flashcardStates, todayKey, sessionReviewed]);

  const activeCard = deck.length > 0 ? deck[currentIndex % deck.length] : null;
  const activeState = activeCard ? flashcardStates[activeCard.id] : undefined;

  const handleRate = useCallback(
    (rating: 1 | 2 | 3 | 4) => {
      if (!activeCard) return;
      onRateCard(activeCard.id, activeCard.topicId, rating);
      setFlipped(false);
      setShowHint(false);

      if (queueMode === 'due') {
        setSessionReviewed((prev) => [...prev, activeCard.id]);
        setCurrentIndex(0);
      } else {
        setCurrentIndex((prev) => prev + 1);
      }
    },
    [activeCard, onRateCard, queueMode]
  );

  // Keyboard shortcuts for fast review
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }
      if (!activeCard) return;
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((f) => !f);
      } else if (flipped && ['1', '2', '3', '4'].includes(e.key)) {
        e.preventDefault();
        handleRate(Number(e.key) as 1 | 2 | 3 | 4);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeCard, flipped, handleRate]);

  const masteredCount = FLASHCARDS.filter((c) => {
    const st = flashcardStates[c.id];
    return st && st.repetitions >= 2 && st.intervalDays >= 6;
  }).length;

  const totalDue = FLASHCARDS.filter((c) => {
    const st = flashcardStates[c.id];
    return !st || st.nextReviewDate <= todayKey;
  }).length;

  return (
    <div className="max-w-3xl mx-auto space-y-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] dark:text-[#f8fafc]">
            Flashcards
          </h1>
          <p className="text-sm text-[#596273] dark:text-[#94a3b8] mt-1.5 tabular-nums">
            {totalDue} due today · {masteredCount} of {FLASHCARDS.length} mastered via SM-2 spacing
          </p>
        </div>

        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#e9edf2] dark:bg-[#162033] self-start sm:self-auto">
          {([
            ['due', 'Due today'],
            ['all', 'All cards'],
            ['struggling', 'Struggling'],
          ] as const).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setQueueMode(key);
                setCurrentIndex(0);
                setFlipped(false);
                setShowHint(false);
              }}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap ${
                queueMode === key
                  ? 'bg-white dark:bg-[#0b1120] text-[#111827] dark:text-[#f8fafc] shadow-xs'
                  : 'text-[#4b5563] dark:text-[#94a3b8]'
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* Chapter Filter Row */}
      <div className="flex items-center gap-1 p-1 rounded-lg bg-[#e9edf2] dark:bg-[#162033] overflow-x-auto no-scrollbar">
        <button
          type="button"
          onClick={() => {
            setChapterFilter('all');
            setTopicFilter(null);
            setCurrentIndex(0);
            setFlipped(false);
          }}
          className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
            chapterFilter === 'all' && !topicFilter
              ? 'bg-white dark:bg-[#0b1120] text-[#111827] dark:text-[#f8fafc] shadow-xs'
              : 'text-[#4b5563] dark:text-[#94a3b8]'
          }`}
        >
          All chapters
        </button>
        {CHAPTERS.map((ch) => (
          <button
            key={ch.id}
            type="button"
            onClick={() => {
              setChapterFilter(ch.id);
              setTopicFilter(null);
              setCurrentIndex(0);
              setFlipped(false);
            }}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              chapterFilter === ch.id && !topicFilter
                ? 'bg-white dark:bg-[#0b1120] text-[#111827] dark:text-[#f8fafc] shadow-xs'
                : 'text-[#4b5563] dark:text-[#94a3b8]'
            }`}
          >
            {ch.shortTitle}
          </button>
        ))}
      </div>

      {topicFilter && TOPIC_MAP[topicFilter] && (
        <div className="flex items-center justify-between text-xs text-[#4b5563] dark:text-[#94a3b8] px-1">
          <span>Filtered to topic: <strong className="text-[#111827] dark:text-[#f8fafc]">{TOPIC_MAP[topicFilter].title}</strong></span>
          <button
            type="button"
            onClick={() => setTopicFilter(null)}
            className="text-[#0369a1] dark:text-[#38bdf8] hover:underline"
          >
            Show all
          </button>
        </div>
      )}

      {/* Card Stage */}
      {!activeCard ? (
        <div className="rounded-2xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] p-12 text-center">
          <h2 className="font-display text-2xl font-semibold text-[#111827] dark:text-[#f8fafc] mb-2">
            {queueMode === 'due' ? 'Queue complete for today' : 'No cards in this filter'}
          </h2>
          <p className="text-sm text-[#596273] dark:text-[#94a3b8] mb-6">
            {queueMode === 'due'
              ? `You reviewed ${sessionReviewed.length} card${sessionReviewed.length === 1 ? '' : 's'} in this session. Switch to All cards to keep drilling.`
              : 'Try another chapter or switch back to All cards.'}
          </p>
          <button
            type="button"
            onClick={() => {
              setQueueMode('all');
              setSessionReviewed([]);
              setCurrentIndex(0);
            }}
            className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            Practice all cards
          </button>
        </div>
      ) : (
        <div className="space-y-5">
          <div className="flex items-center justify-between text-xs text-[#596273] dark:text-[#94a3b8] tabular-nums">
            <span>
              {CHAPTER_MAP[activeCard.chapterId].number}. {CHAPTER_MAP[activeCard.chapterId].shortTitle}
              <span aria-hidden="true" className="mx-2">·</span>
              {TOPIC_MAP[activeCard.topicId]?.title}
            </span>
            <span>
              Card {(currentIndex % deck.length) + 1} / {deck.length}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="w-full min-h-[290px] sm:min-h-[320px] rounded-2xl border border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] hover:border-[#0369a1]/40 dark:hover:border-[#38bdf8]/40 transition-colors p-8 sm:p-12 flex flex-col justify-between text-left"
          >
            <div className="text-xs font-medium text-[#596273] dark:text-[#94a3b8]">
              {flipped ? 'Answer' : 'Prompt'}
            </div>

            <div className="my-6 space-y-4">
              {!flipped ? (
                <>
                  <p className="font-display text-2xl sm:text-[28px] leading-snug font-medium text-[#111827] dark:text-[#f8fafc] text-balance">
                    {activeCard.front}
                  </p>
                  {activeCard.frontLatex && (
                    <div className="pt-2 overflow-x-auto">
                      <MathFormula latex={activeCard.frontLatex} display />
                    </div>
                  )}
                </>
              ) : (
                <>
                  <p className="text-base sm:text-lg leading-relaxed text-[#1f2937] dark:text-[#e2e8f0]">
                    {activeCard.back}
                  </p>
                  {activeCard.backLatex && (
                    <div className="pt-2 overflow-x-auto">
                      <MathFormula latex={activeCard.backLatex} display />
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="flex items-center justify-between text-xs text-[#596273] dark:text-[#94a3b8]">
              <span>{flipped ? 'Rate recall below (keys 1–4)' : 'Click card or press Space to reveal'}</span>
              {activeState && (
                <span className="font-mono tabular-nums">
                  Ease {activeState.easeFactor.toFixed(2)} · Rep {activeState.repetitions}
                </span>
              )}
            </div>
          </button>

          {/* Controls below card */}
          {!flipped ? (
            <div className="flex items-center justify-between gap-3">
              {activeCard.hint ? (
                <button
                  type="button"
                  onClick={() => setShowHint((h) => !h)}
                  className="text-xs font-medium text-[#4b5563] dark:text-[#94a3b8] hover:text-[#111827] dark:hover:text-[#f8fafc]"
                >
                  {showHint ? `Hint: ${activeCard.hint}` : 'Show hint'}
                </button>
              ) : (
                <div />
              )}
              <button
                type="button"
                onClick={() => setFlipped(true)}
                className="px-5 py-2.5 text-sm font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] dark:bg-[#0ea5e9] dark:text-[#0b1120] transition-colors whitespace-nowrap"
              >
                Reveal answer
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {([
                { rating: 1 as const, label: 'Again', tone: 'text-[#be123c] dark:text-[#fb7185] border-[#f5d0d7] dark:border-[#5f2232] hover:bg-[#fff5f6] dark:hover:bg-[#231219]' },
                { rating: 2 as const, label: 'Hard', tone: 'text-[#b45309] dark:text-[#fbbf24] border-[#f3dfc1] dark:border-[#5a4220] hover:bg-[#fffaf0] dark:hover:bg-[#221a10]' },
                { rating: 3 as const, label: 'Good', tone: 'text-[#0369a1] dark:text-[#38bdf8] border-[#c8def0] dark:border-[#1e3c5c] hover:bg-[#f0f7fc] dark:hover:bg-[#102032]' },
                { rating: 4 as const, label: 'Easy', tone: 'text-[#047857] dark:text-[#34d399] border-[#bfe5d6] dark:border-[#174838] hover:bg-[#effaf5] dark:hover:bg-[#0d241c]' },
              ]).map((btn) => {
                const next = computeNextSm2(activeState, btn.rating);
                return (
                  <button
                    key={btn.rating}
                    type="button"
                    onClick={() => handleRate(btn.rating)}
                    className={`rounded-xl border bg-white dark:bg-[#111827] py-3 px-4 text-center transition-colors ${btn.tone}`}
                  >
                    <div className="text-sm font-semibold">{btn.rating}. {btn.label}</div>
                    <div className="text-[11px] font-mono tabular-nums text-[#596273] dark:text-[#94a3b8] mt-0.5">
                      in {next.intervalDays}d
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Deep link back to source guide */}
          <div className="pt-2 text-right">
            <button
              type="button"
              onClick={() => onOpenTopic(activeCard.topicId)}
              className="inline-flex items-center gap-1 text-xs font-medium text-[#4b5563] dark:text-[#94a3b8] hover:text-[#0369a1] dark:hover:text-[#38bdf8]"
            >
              Read full guide: {TOPIC_MAP[activeCard.topicId]?.title}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
