import { ArrowRight, Bookmark, CheckCircle2, Clock, Search, SlidersHorizontal } from 'lucide-react';
import { useMemo, useState } from 'react';
import { CHAPTERS, TOPICS } from '../data/curriculum';
import type { ChapterId, MasteryStatus, TopicProgressRecord } from '../types/study';

interface TopicsViewProps {
  initialChapter: ChapterId | 'all';
  topicProgress: Record<string, TopicProgressRecord>;
  onSelectTopic: (topicId: string) => void;
}

export function TopicsView({ initialChapter, topicProgress, onSelectTopic }: TopicsViewProps) {
  const [chapterFilter, setChapterFilter] = useState<ChapterId | 'all'>(initialChapter);
  const [statusFilter, setStatusFilter] = useState<'all' | MasteryStatus | 'bookmarked'>('all');
  const [search, setSearch] = useState('');

  const filteredTopics = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TOPICS.filter((topic) => {
      if (chapterFilter !== 'all' && topic.chapterId !== chapterFilter) return false;
      const rec = topicProgress[topic.id];
      const st: MasteryStatus = rec?.status ?? 'not_started';
      if (statusFilter === 'bookmarked' && !rec?.bookmarked) return false;
      if (statusFilter !== 'all' && statusFilter !== 'bookmarked' && st !== statusFilter) return false;
      if (q) {
        const hay = `${topic.title} ${topic.shortSummary} ${topic.keyTakeaway}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [chapterFilter, statusFilter, search, topicProgress]);

  const groupedChapters = useMemo(() => {
    return CHAPTERS.map((ch) => ({
      chapter: ch,
      topics: filteredTopics.filter((t) => t.chapterId === ch.id),
    })).filter((g) => g.topics.length > 0);
  }, [filteredTopics]);

  return (
    <div className="space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111827] dark:text-[#f8fafc]">
            Study Topics
          </h1>
          <p className="text-sm text-[#596273] dark:text-[#94a3b8] mt-1.5">
            {filteredTopics.length} of {TOPICS.length} guides shown · Select any topic to read full notes, formulas, and interactive labs.
          </p>
        </div>

        {/* Search */}
        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#596273] dark:text-[#94a3b8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Filter topics..."
            aria-label="Search study topics"
            className="w-full pl-9 pr-3 py-2 text-sm rounded-lg border border-[#d1d7e0] dark:border-[#2a3950] bg-white dark:bg-[#111827] text-[#111827] dark:text-[#f1f5f9] placeholder:text-[#6b7280] focus:outline-none focus:ring-2 focus:ring-[#0369a1]/40"
          />
        </div>
      </div>

      {/* Chapter Segmented Filter + Status Filter */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 pb-4 border-b border-[#e2e6ec] dark:border-[#1f2d42]">
        <div className="flex items-center gap-1 p-1 rounded-lg bg-[#e9edf2] dark:bg-[#162033] overflow-x-auto no-scrollbar">
          <button
            type="button"
            onClick={() => setChapterFilter('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
              chapterFilter === 'all'
                ? 'bg-white dark:bg-[#0b1120] text-[#111827] dark:text-[#f8fafc] shadow-xs'
                : 'text-[#4b5563] dark:text-[#94a3b8] hover:text-[#111827] dark:hover:text-[#f8fafc]'
            }`}
          >
            All chapters
          </button>
          {CHAPTERS.map((ch) => (
            <button
              key={ch.id}
              type="button"
              onClick={() => setChapterFilter(ch.id)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 ${
                chapterFilter === ch.id
                  ? 'bg-white dark:bg-[#0b1120] text-[#111827] dark:text-[#f8fafc] shadow-xs'
                  : 'text-[#4b5563] dark:text-[#94a3b8] hover:text-[#111827] dark:hover:text-[#f8fafc]'
              }`}
            >
              {ch.shortTitle}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <SlidersHorizontal className="w-3.5 h-3.5 text-[#596273] dark:text-[#94a3b8]" />
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value as 'all' | MasteryStatus | 'bookmarked')}
            aria-label="Filter by mastery status"
            className="text-xs font-medium rounded-lg border border-[#d1d7e0] dark:border-[#2a3950] bg-white dark:bg-[#111827] text-[#111827] dark:text-[#f1f5f9] px-2.5 py-1.5 focus:outline-none focus:ring-2 focus:ring-[#0369a1]/40"
          >
            <option value="all">All statuses</option>
            <option value="not_started">Not started</option>
            <option value="reviewing">Reviewing</option>
            <option value="mastered">Mastered</option>
            <option value="bookmarked">Bookmarked</option>
          </select>
        </div>
      </div>

      {/* Grouped Topic Rows */}
      {groupedChapters.length === 0 ? (
        <div className="py-16 text-center">
          <p className="text-base font-medium text-[#111827] dark:text-[#f8fafc] mb-1">No matching topics</p>
          <p className="text-sm text-[#596273] dark:text-[#94a3b8] mb-4">
            Adjust your search or status filter to view more guides.
          </p>
          <button
            type="button"
            onClick={() => {
              setChapterFilter('all');
              setStatusFilter('all');
              setSearch('');
            }}
            className="px-4 py-2 text-xs font-medium rounded-lg bg-[#0369a1] text-white hover:bg-[#075985] transition-colors"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="space-y-12">
          {groupedChapters.map(({ chapter, topics }) => (
            <section key={chapter.id}>
              <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-4">
                <h2 className="font-display text-xl sm:text-2xl font-semibold text-[#111827] dark:text-[#f8fafc]">
                  {chapter.number}. {chapter.title}
                </h2>
                <span className="text-xs text-[#596273] dark:text-[#94a3b8]">{chapter.edition}</span>
              </div>

              <div className="bg-white dark:bg-[#111827] border border-[#e2e6ec] dark:border-[#1f2d42] rounded-xl divide-y divide-[#e2e6ec] dark:divide-[#1f2d42] overflow-hidden">
                {topics.map((topic) => {
                  const rec = topicProgress[topic.id];
                  const status: MasteryStatus = rec?.status ?? 'not_started';
                  const statusLabel =
                    status === 'mastered'
                      ? 'Mastered'
                      : status === 'reviewing'
                      ? 'Reviewing'
                      : 'Not started';
                  const statusClass =
                    status === 'mastered'
                      ? 'text-[#047857] dark:text-[#34d399]'
                      : status === 'reviewing'
                      ? 'text-[#b45309] dark:text-[#fbbf24]'
                      : 'text-[#596273] dark:text-[#94a3b8]';

                  return (
                    <button
                      key={topic.id}
                      type="button"
                      onClick={() => onSelectTopic(topic.id)}
                      className="w-full p-5 sm:px-6 text-left flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:bg-[#f6f8fb] dark:hover:bg-[#151f33] transition-colors"
                    >
                      <div className="min-w-0">
                        <div className="flex items-center gap-2 text-xs text-[#596273] dark:text-[#94a3b8] mb-1">
                          <span>{topic.difficulty}</span>
                          <span aria-hidden="true">·</span>
                          <span>{topic.interviewWeight} priority</span>
                          <span aria-hidden="true">·</span>
                          <span className="inline-flex items-center gap-1 tabular-nums">
                            <Clock className="w-3 h-3" /> {topic.readMinutes} min
                          </span>
                          {topic.visualizerId && (
                            <>
                              <span aria-hidden="true">·</span>
                              <span className="text-[#0369a1] dark:text-[#38bdf8]">Interactive lab</span>
                            </>
                          )}
                        </div>
                        <h3 className="text-base font-semibold text-[#111827] dark:text-[#f8fafc] leading-snug">
                          {topic.title}
                        </h3>
                        <p className="text-sm text-[#4b5563] dark:text-[#94a3b8] mt-1 line-clamp-2">
                          {topic.shortSummary}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        {rec?.bookmarked && (
                          <Bookmark className="w-4 h-4 fill-[#0369a1] text-[#0369a1] dark:fill-[#38bdf8] dark:text-[#38bdf8]" aria-label="Bookmarked" />
                        )}
                        <span className={`inline-flex items-center gap-1.5 text-xs font-medium whitespace-nowrap ${statusClass}`}>
                          {status === 'mastered' && <CheckCircle2 className="w-3.5 h-3.5" />}
                          {statusLabel}
                        </span>
                        {rec && rec.attemptsCount > 0 && (
                          <span className="text-xs font-mono tabular-nums text-[#596273] dark:text-[#94a3b8]">
                            {rec.bestQuizScore}%
                          </span>
                        )}
                        <ArrowRight className="w-4 h-4 text-[#94a3b8]" />
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
