import { Moon, Sun } from 'lucide-react';
import { useCallback, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FlashcardsView } from './components/FlashcardsView';
import { OverviewView } from './components/OverviewView';
import { QuizView } from './components/QuizView';
import { TopicReaderView } from './components/TopicReaderView';
import { TopicsView } from './components/TopicsView';
import { TOPIC_MAP } from './data/curriculum';
import { useStudyStore } from './hooks/useStudyStore';
import type { ChapterId } from './types/study';

type NavView = 'overview' | 'topics' | 'reader' | 'flashcards' | 'quiz';

function StatfieldApp() {
  const store = useStudyStore();
  const [view, setView] = useState<NavView>('overview');
  const [topicsChapter, setTopicsChapter] = useState<ChapterId | 'all'>('all');
  const [activeTopicId, setActiveTopicId] = useState<string>('bias-variance');
  const [flashcardChapter, setFlashcardChapter] = useState<ChapterId | 'all'>('all');
  const [flashcardTopicId, setFlashcardTopicId] = useState<string | null>(null);
  const [autoStartDaily, setAutoStartDaily] = useState(false);
  const [quizTopicId, setQuizTopicId] = useState<string | null>(null);

  const openTopic = useCallback((topicId: string) => {
    setActiveTopicId(topicId);
    setView('reader');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openTopics = useCallback((chapterId: ChapterId | 'all' = 'all') => {
    setTopicsChapter(chapterId);
    setView('topics');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const openFlashcards = useCallback((chapterId: ChapterId | 'all' = 'all', topicId: string | null = null) => {
    setFlashcardChapter(chapterId);
    setFlashcardTopicId(topicId);
    setView('flashcards');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startDailyQuiz = useCallback(() => {
    setQuizTopicId(null);
    setAutoStartDaily(true);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const startTopicQuiz = useCallback((topicId: string) => {
    setAutoStartDaily(false);
    setQuizTopicId(topicId);
    setView('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const clearAutoStart = useCallback(() => {
    setAutoStartDaily(false);
    setQuizTopicId(null);
  }, []);

  const navItems: { id: Exclude<NavView, 'reader'>; label: string }[] = [
    { id: 'overview', label: 'Overview' },
    { id: 'topics', label: 'Topics' },
    { id: 'flashcards', label: 'Flashcards' },
    { id: 'quiz', label: 'Daily Quiz' },
  ];

  const activeTopic = TOPIC_MAP[activeTopicId];

  return (
    <div className="min-h-screen flex flex-col bg-[#f6f7f9] dark:bg-[#0b1120] text-[#111827] dark:text-[#f1f5f9] transition-colors">
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-[#f6f7f9]/92 dark:bg-[#0b1120]/92 backdrop-blur-md border-b border-[#e2e6ec] dark:border-[#1f2d42]">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Single text wordmark */}
          <button
            type="button"
            onClick={() => {
              setView('overview');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="font-display text-xl font-bold tracking-tight text-[#111827] dark:text-[#f8fafc] whitespace-nowrap shrink-0"
          >
            Statfield
          </button>

          {/* Zone 2: 4 concise single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden md:flex items-center gap-7 text-sm font-medium">
            {navItems.map((item) => {
              const isActive = view === item.id || (view === 'reader' && item.id === 'topics');
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => {
                    if (item.id === 'topics') setTopicsChapter('all');
                    if (item.id === 'flashcards') {
                      setFlashcardChapter('all');
                      setFlashcardTopicId(null);
                    }
                    setView(item.id);
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`py-1 whitespace-nowrap shrink-0 border-b-2 transition-colors ${
                    isActive
                      ? 'border-[#0369a1] dark:border-[#38bdf8] text-[#111827] dark:text-[#f8fafc]'
                      : 'border-transparent text-[#4b5563] dark:text-[#94a3b8] hover:text-[#111827] dark:hover:text-[#f8fafc]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: 1 primary action */}
          <div className="flex items-center shrink-0">
            {store.user ? (
              <button
                type="button"
                onClick={store.logOut}
                className="px-4 py-2 text-xs font-medium rounded-lg border border-[#d1d7e0] dark:border-[#2a3950] bg-white dark:bg-[#111827] text-[#111827] dark:text-[#f1f5f9] hover:bg-[#eef1f5] dark:hover:bg-[#1a263b] transition-colors whitespace-nowrap shrink-0"
              >
                Sign out
              </button>
            ) : (
              <button
                type="button"
                onClick={store.signInWithGoogle}
                className="px-4 py-2 text-xs font-medium rounded-lg bg-[#111827] dark:bg-[#f1f5f9] text-white dark:text-[#0b1120] hover:bg-[#1f2937] dark:hover:bg-white transition-colors whitespace-nowrap shrink-0"
              >
                Sign in to sync
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Mobile compact nav row (single scrollable strip, respects 15% cap) */}
      <nav aria-label="Mobile navigation" className="md:hidden border-b border-[#e2e6ec] dark:border-[#1f2d42] bg-white dark:bg-[#111827] px-4 py-2 flex items-center gap-4 overflow-x-auto no-scrollbar">
        {navItems.map((item) => {
          const isActive = view === item.id || (view === 'reader' && item.id === 'topics');
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`text-xs font-medium whitespace-nowrap shrink-0 py-1 border-b-2 ${
                isActive
                  ? 'border-[#0369a1] dark:border-[#38bdf8] text-[#111827] dark:text-[#f8fafc]'
                  : 'border-transparent text-[#596273] dark:text-[#94a3b8]'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </nav>

      {/* Optional subtle sync notice only on real error */}
      {store.syncError && (
        <div className="max-w-7xl w-full mx-auto px-5 sm:px-8 pt-4">
          <p className="text-xs text-[#9f1239] dark:text-[#fda4af] bg-[#fff5f6] dark:bg-[#231219] border border-[#f5d0d7] dark:border-[#5f2232] rounded-lg px-4 py-2">
            {store.syncError}
          </p>
        </div>
      )}

      {/* Main Content Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-5 sm:px-8 py-10 sm:py-12">
        {view === 'overview' && (
          <OverviewView
            profile={store.profile}
            topicProgress={store.topicProgress}
            flashcardStates={store.flashcardStates}
            quizAttempts={store.quizAttempts}
            onStartDailyQuiz={startDailyQuiz}
            onOpenTopics={openTopics}
            onOpenTopic={openTopic}
            onOpenFlashcards={(chId) => openFlashcards(chId ?? 'all', null)}
          />
        )}

        {view === 'topics' && (
          <TopicsView
            initialChapter={topicsChapter}
            topicProgress={store.topicProgress}
            onSelectTopic={openTopic}
          />
        )}

        {view === 'reader' && activeTopic && (
          <TopicReaderView
            topic={activeTopic}
            progress={store.topicProgress[activeTopic.id]}
            onBack={() => setView('topics')}
            onNavigateTopic={openTopic}
            onUpdateProgress={store.updateTopicProgress}
            onPracticeFlashcards={(tid) => openFlashcards('all', tid)}
            onQuizTopic={startTopicQuiz}
          />
        )}

        {view === 'flashcards' && (
          <FlashcardsView
            initialChapter={flashcardChapter}
            initialTopicId={flashcardTopicId}
            flashcardStates={store.flashcardStates}
            onRateCard={store.reviewFlashcard}
            onOpenTopic={openTopic}
          />
        )}

        {view === 'quiz' && (
          <QuizView
            profile={store.profile}
            quizAttempts={store.quizAttempts}
            autoStartDaily={autoStartDaily}
            initialTopicId={quizTopicId}
            onClearAutoStart={clearAutoStart}
            onCompleteQuiz={store.recordQuizAttempt}
            onOpenTopic={openTopic}
          />
        )}
      </main>

      {/* Quiet Editorial Footer with Theme Switch */}
      <footer className="border-t border-[#e2e6ec] dark:border-[#1f2d42] mt-16">
        <div className="max-w-7xl mx-auto px-5 sm:px-8 py-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-xs text-[#596273] dark:text-[#94a3b8]">
          <div>
            <span>Statfield Study Guide</span>
            <span aria-hidden="true" className="mx-2">·</span>
            <span>Inspired by Thirupathi Thangavel’s expanded cheat sheet &amp; canonical ML references</span>
          </div>

          <div className="flex items-center gap-5 shrink-0">
            <span>
              {store.user ? `Synced as ${store.profile.displayName}` : 'Local guest mode'}
            </span>
            <button
              type="button"
              onClick={store.toggleTheme}
              aria-label="Toggle light or dark theme"
              className="inline-flex items-center gap-1.5 text-[#374151] dark:text-[#cbd5e1] hover:text-[#111827] dark:hover:text-[#f8fafc] transition-colors whitespace-nowrap"
            >
              {store.profile.themePreference === 'dark' ? (
                <>
                  <Sun className="w-3.5 h-3.5" /> Light mode
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5" /> Dark mode
                </>
              )}
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default function App() {
  return (
    <ErrorBoundary>
      <StatfieldApp />
    </ErrorBoundary>
  );
}
